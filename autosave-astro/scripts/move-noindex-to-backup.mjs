import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CLEANUP_REPORT_RELATIVE_PATH,
  DEFAULT_SCAN_CONCURRENCY,
  hasNoindexMeta,
  isRedirectShimPage,
  listHtmlFiles,
  mapWithConcurrency,
  readHtmlHead,
} from './lib/html-noindex-scan.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const defaultProjectRoot = path.resolve(__dirname, '..');

function getRunStamp() {
  return new Date().toISOString().replace(/[:.]/g, '-');
}

function normalizeRoutePath(pathname) {
  if (!pathname.startsWith('/')) {
    pathname = `/${pathname}`;
  }

  if (pathname !== '/' && !pathname.endsWith('/')) {
    pathname = `${pathname}/`;
  }

  return pathname;
}

function routeFromRelativeHtmlPath(relativePath) {
  const posixPath = relativePath.split(path.sep).join('/');

  if (posixPath === 'index.html') {
    return '/';
  }

  if (posixPath.endsWith('/index.html')) {
    return normalizeRoutePath(`/${posixPath.slice(0, -'/index.html'.length)}`);
  }

  return normalizeRoutePath(`/${posixPath.replace(/\.html$/i, '')}`);
}

async function pruneEmptyDirectories(dir, rootDir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    if (!entry.isDirectory()) {
      continue;
    }

    const subDir = path.join(dir, entry.name);
    await pruneEmptyDirectories(subDir, rootDir);
  }

  const postEntries = await fs.readdir(dir);
  if (postEntries.length === 0 && dir !== rootDir) {
    await fs.rmdir(dir);
  }
}

async function cleanSitemaps(distDir, routesToRemove) {
  const entries = await fs.readdir(distDir, { withFileTypes: true });
  const sitemapFiles = entries
    .filter((entry) => entry.isFile() && /^sitemap.*\.xml$/i.test(entry.name))
    .map((entry) => path.join(distDir, entry.name));

  if (sitemapFiles.length === 0 || routesToRemove.size === 0) {
    return;
  }

  for (const sitemapPath of sitemapFiles) {
    const xml = await fs.readFile(sitemapPath, 'utf8');

    const updatedXml = xml.replace(/<url>[\s\S]*?<\/url>/gi, (block) => {
      const locMatch = block.match(/<loc>([^<]+)<\/loc>/i);
      if (!locMatch) {
        return block;
      }

      let pathname;
      try {
        pathname = new URL(locMatch[1]).pathname;
      } catch {
        return block;
      }

      const normalized = normalizeRoutePath(pathname);
      if (routesToRemove.has(normalized)) {
        return '';
      }

      return block;
    });

    if (updatedXml !== xml) {
      await fs.writeFile(sitemapPath, updatedXml, 'utf8');
    }
  }
}

async function writeCleanupStatusReport(reportPath, report) {
  await fs.mkdir(path.dirname(reportPath), { recursive: true });
  await fs.writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
}

export async function runNoindexCleanup(options = {}) {
  const projectRoot = options.projectRoot ?? defaultProjectRoot;
  const distDir = options.distDir ?? path.join(projectRoot, 'dist');
  const backupRootDir = options.backupRootDir ?? path.join(projectRoot, 'backup', 'noindex-pages');
  const reportPath = options.reportPath ?? path.join(projectRoot, CLEANUP_REPORT_RELATIVE_PATH);
  const concurrency = options.concurrency ?? DEFAULT_SCAN_CONCURRENCY;

  try {
    await fs.access(distDir);
  } catch {
    console.log('[noindex-cleanup] dist folder not found, skipping.');
    return { skipped: true, scannedFiles: 0, moved: [], remainingNoindexPaths: [] };
  }

  const htmlFiles = await listHtmlFiles(distDir);

  if (htmlFiles.length === 0) {
    await writeCleanupStatusReport(reportPath, {
      generatedAt: new Date().toISOString(),
      scannedFiles: 0,
      movedCount: 0,
      remainingNoindexPaths: [],
    });
    console.log('[noindex-cleanup] no html files found in dist, skipping.');
    return { skipped: true, scannedFiles: 0, moved: [], remainingNoindexPaths: [] };
  }

  const scanResults = await mapWithConcurrency(
    htmlFiles,
    async (filePath) => {
      const html = await readHtmlHead(filePath);

      // Keep redirect shim pages even if they include noindex.
      if (!hasNoindexMeta(html) || isRedirectShimPage(html)) {
        return null;
      }

      const relativePath = path.relative(distDir, filePath);
      const posixRelativePath = relativePath.split(path.sep).join('/');
      const route = routeFromRelativeHtmlPath(relativePath);

      return {
        filePath,
        relativePath,
        posixRelativePath,
        route,
      };
    },
    concurrency
  );

  const matchedPages = scanResults
    .filter(Boolean)
    .sort((a, b) => a.posixRelativePath.localeCompare(b.posixRelativePath));

  const runStamp = getRunStamp();
  const runBackupDir = path.join(backupRootDir, runStamp);
  const moved = [];
  const removedRoutes = new Set();
  const remainingNoindexPaths = [];
  const pagesToMove = [];

  for (const page of matchedPages) {
    // Keep 404.html and /car-ac/* pages live with noindex, follow so 404s return real
    // HTTP 404 responses and /car-ac/* users never hit 404s while Google drops them
    // from the index and they are removed from sitemaps.
    if (page.route === '/404/' || page.route.startsWith('/car-ac/') || page.route.startsWith('/en/car-ac/')) {
      removedRoutes.add(page.route);
      remainingNoindexPaths.push(page.posixRelativePath);
      continue;
    }

    pagesToMove.push(page);
  }

  if (pagesToMove.length === 0) {
    if (removedRoutes.size > 0) {
      await cleanSitemaps(distDir, removedRoutes);
    }

    await writeCleanupStatusReport(reportPath, {
      generatedAt: new Date().toISOString(),
      scannedFiles: htmlFiles.length,
      movedCount: 0,
      remainingNoindexPaths,
    });
    console.log('[noindex-cleanup] no noindex pages moved.');
    return { skipped: false, scannedFiles: htmlFiles.length, moved: [], remainingNoindexPaths };
  }

  const movedEntries = await mapWithConcurrency(
    pagesToMove,
    async (page) => {
      const backupPath = path.join(runBackupDir, page.relativePath);

      await fs.mkdir(path.dirname(backupPath), { recursive: true });
      await fs.copyFile(page.filePath, backupPath);
      await fs.unlink(page.filePath);

      return {
        route: page.route,
        source: page.posixRelativePath,
        backup: path.relative(projectRoot, backupPath).split(path.sep).join('/'),
      };
    },
    concurrency
  );

  for (const entry of movedEntries) {
    removedRoutes.add(entry.route);
    moved.push(entry);
  }

  if (removedRoutes.size > 0) {
    await cleanSitemaps(distDir, removedRoutes);
  }
  await pruneEmptyDirectories(distDir, distDir);

  const manifest = {
    generatedAt: new Date().toISOString(),
    totalMoved: moved.length,
    moved,
  };

  await fs.writeFile(
    path.join(runBackupDir, 'manifest.json'),
    `${JSON.stringify(manifest, null, 2)}\n`,
    'utf8'
  );

  await writeCleanupStatusReport(reportPath, {
    generatedAt: new Date().toISOString(),
    scannedFiles: htmlFiles.length,
    movedCount: moved.length,
    remainingNoindexPaths,
  });

  console.log(`[noindex-cleanup] moved ${moved.length} noindex page(s) to ${path.relative(projectRoot, runBackupDir)}.`);
  return { skipped: false, scannedFiles: htmlFiles.length, moved, remainingNoindexPaths, runBackupDir };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  runNoindexCleanup().catch((error) => {
    console.error('[noindex-cleanup] failed:', error);
    process.exitCode = 1;
  });
}
