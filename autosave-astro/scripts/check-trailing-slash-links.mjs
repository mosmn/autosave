import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const SITE_ORIGINS = new Set(['https://autosaveks.com', 'http://autosaveks.com']);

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

function hasNoindexMeta(html) {
  const metaTags = html.match(/<meta\b[^>]*>/gi) ?? [];

  return metaTags.some((tag) => {
    const isRobotsMeta = /name\s*=\s*["']robots["']/i.test(tag);
    const hasNoindex = /content\s*=\s*["'][^"']*noindex/i.test(tag);
    return isRobotsMeta && hasNoindex;
  });
}

function isRedirectShimPage(html) {
  return /<meta\s+http-equiv\s*=\s*["']refresh["']/i.test(html) && /<title>\s*Redirecting to:/i.test(html);
}

function isErrorPageRoute(route) {
  return route === '/404/' || route === '/en/404/';
}

async function listHtmlFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await listHtmlFiles(fullPath)));
      continue;
    }

    if (entry.isFile() && entry.name.endsWith('.html')) {
      files.push(fullPath);
    }
  }

  return files;
}

function extractAnchorHrefs(html) {
  const stripped = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');

  const anchorTags = stripped.match(/<a\b[^>]*>/gi) ?? [];
  const hrefs = [];

  for (const tag of anchorTags) {
    const match = tag.match(/(?:^|\s)href\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
    if (!match) {
      continue;
    }

    const href = (match[1] ?? match[2] ?? '').trim();
    if (href) {
      hrefs.push(href);
    }
  }

  return hrefs;
}

function parseInternalHref(href) {
  if (
    !href ||
    href.startsWith('#') ||
    href.startsWith('?') ||
    href.startsWith('//') ||
    /^(?:mailto|tel|javascript|data):/i.test(href)
  ) {
    return null;
  }

  let pathname;
  let suffix = '';

  if (/^https?:\/\//i.test(href)) {
    let parsed;
    try {
      parsed = new URL(href);
    } catch {
      return null;
    }

    if (!SITE_ORIGINS.has(parsed.origin.toLowerCase())) {
      return null;
    }

    pathname = parsed.pathname;
    suffix = `${parsed.search}${parsed.hash}`;
  } else if (href.startsWith('/')) {
    const match = href.match(/^([^?#]*)(.*)$/);
    pathname = match?.[1] || href;
    suffix = match?.[2] || '';
  } else {
    return null;
  }

  if (pathname === '/' || /\.[a-z0-9]+$/i.test(pathname)) {
    return null;
  }

  return { pathname, suffix };
}

async function main() {
  try {
    await fs.access(distDir);
  } catch {
    throw new Error('dist folder is missing. Run `pnpm build` first.');
  }

  const htmlFiles = await listHtmlFiles(distDir);
  if (htmlFiles.length === 0) {
    throw new Error('No HTML files found in dist. Run `pnpm build` first.');
  }

  const pages = [];
  const liveRoutes = new Set();

  for (const filePath of htmlFiles) {
    const html = await fs.readFile(filePath, 'utf8');
    const relativePath = path.relative(distDir, filePath).split(path.sep).join('/');
    const route = routeFromRelativeHtmlPath(relativePath);
    const redirectShim = isRedirectShimPage(html);
    const noindex = hasNoindexMeta(html);
    const errorPage = isErrorPageRoute(route);

    if (!redirectShim && !errorPage) {
      liveRoutes.add(route);
    }

    if (!redirectShim && !noindex && !errorPage) {
      pages.push({ relativePath, route, html });
    }
  }

  const violations = [];
  const affectedPages = new Set();
  const uniqueTargets = new Set();

  for (const page of pages) {
    const hrefs = extractAnchorHrefs(page.html);

    for (const href of hrefs) {
      const parsed = parseInternalHref(href);
      if (!parsed) {
        continue;
      }

      if (parsed.pathname.endsWith('/')) {
        continue;
      }

      const canonicalRoute = `${parsed.pathname}/`;
      if (!liveRoutes.has(canonicalRoute)) {
        continue;
      }

      affectedPages.add(page.route);
      uniqueTargets.add(canonicalRoute);
      violations.push({
        sourceRoute: page.route,
        sourceFile: page.relativePath,
        href,
        expectedHref: `${canonicalRoute}${parsed.suffix}`,
      });
    }
  }

  if (violations.length > 0) {
    console.error(
      `[trailing-slash-audit] FAILED: Found ${violations.length} non-trailing-slash internal link(s) across ${affectedPages.size} of ${pages.length} indexable page(s) targeting ${uniqueTargets.size} live canonical URL(s).`
    );

    const previewLimit = 30;
    for (const violation of violations.slice(0, previewLimit)) {
      console.error(
        `  - ${violation.sourceRoute}: "${violation.href}" -> "${violation.expectedHref}"`
      );
    }

    if (violations.length > previewLimit) {
      console.error(`  ... and ${violations.length - previewLimit} more.`);
    }

    process.exitCode = 1;
    return;
  }

  console.log(
    `[trailing-slash-audit] OK: 0 non-trailing-slash internal links to live routes across ${pages.length} indexable pages (${liveRoutes.size} live routes checked).`
  );
}

main().catch((error) => {
  console.error('[trailing-slash-audit] failed:', error.message);
  process.exitCode = 1;
});
