import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CLEANUP_REPORT_RELATIVE_PATH,
  DEFAULT_SCAN_CONCURRENCY,
  hasNoindexMeta,
  isAllowedNoindexFile,
  isRedirectShimPage,
  listHtmlFiles,
  mapWithConcurrency,
  readHtmlHead,
} from './lib/html-noindex-scan.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const defaultProjectRoot = path.resolve(__dirname, '..');
const DEFAULT_REPORT_MAX_AGE_MS = 5 * 60 * 1000;
const MTIME_TOLERANCE_MS = 1000;

function formatViolationError(violations) {
  return new Error(
    `deploy-dist contains noindex pages:\n${violations.map((v) => ` - ${v}`).join('\n')}`
  );
}

export async function readFreshCleanupReport({
  reportPath,
  distDir,
  maxAgeMs = DEFAULT_REPORT_MAX_AGE_MS,
  nowMs = Date.now(),
}) {
  try {
    const [raw, reportStat, distStat] = await Promise.all([
      fs.readFile(reportPath, 'utf8'),
      fs.stat(reportPath),
      fs.stat(distDir),
    ]);

    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.remainingNoindexPaths) || typeof parsed.generatedAt !== 'string') {
      return null;
    }

    const generatedAtMs = Date.parse(parsed.generatedAt);
    if (!Number.isFinite(generatedAtMs)) {
      return null;
    }

    const ageMs = nowMs - generatedAtMs;
    if (ageMs < -60_000 || ageMs > maxAgeMs) {
      return null;
    }

    if (reportStat.mtimeMs + MTIME_TOLERANCE_MS < distStat.mtimeMs) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

export async function validateDeployDirNoNoindex(options = {}) {
  const projectRoot = options.projectRoot ?? defaultProjectRoot;
  const distDir = options.distDir ?? path.join(projectRoot, 'dist');
  const deployDir = options.deployDir ?? path.join(projectRoot, 'deploy-dist');
  const reportPath = options.reportPath ?? path.join(projectRoot, CLEANUP_REPORT_RELATIVE_PATH);
  const useCleanupReport = options.useCleanupReport ?? false;
  const maxReportAgeMs = options.maxReportAgeMs ?? DEFAULT_REPORT_MAX_AGE_MS;
  const concurrency = options.concurrency ?? DEFAULT_SCAN_CONCURRENCY;

  if (useCleanupReport) {
    const report = await readFreshCleanupReport({
      reportPath,
      distDir,
      maxAgeMs: maxReportAgeMs,
    });

    if (report) {
      const violations = report.remainingNoindexPaths
        .filter((relativePosixPath) => !isAllowedNoindexFile(relativePosixPath))
        .sort();
      if (violations.length > 0) {
        throw formatViolationError(violations);
      }
      return { usedCleanupReport: true, scannedFiles: 0 };
    }
  }

  const htmlFiles = await listHtmlFiles(deployDir);
  const results = await mapWithConcurrency(
    htmlFiles,
    async (filePath) => {
      const relativePosixPath = path.relative(deployDir, filePath).split(path.sep).join('/');
      if (isAllowedNoindexFile(relativePosixPath)) {
        return null;
      }

      const html = await readHtmlHead(filePath);
      if (hasNoindexMeta(html) && !isRedirectShimPage(html)) {
        return relativePosixPath;
      }
      return null;
    },
    concurrency
  );

  const violations = results.filter(Boolean).sort();

  if (violations.length > 0) {
    throw formatViolationError(violations);
  }

  return { usedCleanupReport: false, scannedFiles: htmlFiles.length };
}

export async function prepareDistDeploy(options = {}) {
  const projectRoot = options.projectRoot ?? defaultProjectRoot;
  const distDir = options.distDir ?? path.join(projectRoot, 'dist');
  const deployDir = options.deployDir ?? path.join(projectRoot, 'deploy-dist');

  try {
    await fs.access(distDir);
  } catch {
    throw new Error('dist folder is missing. Run build first.');
  }

  await fs.rm(deployDir, { recursive: true, force: true });
  await fs.cp(distDir, deployDir, { recursive: true });

  const validation = await validateDeployDirNoNoindex({
    ...options,
    projectRoot,
    distDir,
    deployDir,
  });

  console.log('[deploy-dist] deploy-dist prepared from dist with no noindex pages.');
  return validation;
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const useCleanupReport = process.argv.slice(2).includes('--use-cleanup-report');
  prepareDistDeploy({ useCleanupReport }).catch((error) => {
    console.error('[deploy-dist] failed:', error.message);
    process.exitCode = 1;
  });
}
