import { promises as fs } from 'node:fs';
import path from 'node:path';

export const DEFAULT_SCAN_CONCURRENCY = 32;
export const DEFAULT_HEAD_BYTES = 8192;
export const CLEANUP_REPORT_RELATIVE_PATH = path.join('.astro', 'noindex-cleanup-status.json');

export function hasNoindexMeta(html) {
  const metaTags = html.match(/<meta\b[^>]*>/gi) ?? [];

  return metaTags.some((tag) => {
    const isRobotsMeta = /name\s*=\s*["']robots["']/i.test(tag);
    const hasNoindex = /content\s*=\s*["'][^"']*noindex/i.test(tag);
    return isRobotsMeta && hasNoindex;
  });
}

export function isRedirectShimPage(html) {
  return /<meta\s+http-equiv\s*=\s*["']refresh["']/i.test(html) && /<title>\s*Redirecting to:/i.test(html);
}

export function isAllowedNoindexFile(relativePosixPath) {
  return (
    relativePosixPath === '404.html' ||
    relativePosixPath.startsWith('car-ac/') ||
    relativePosixPath.startsWith('en/car-ac/')
  );
}

export async function listHtmlFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  const subDirPromises = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      subDirPromises.push(listHtmlFiles(fullPath));
      continue;
    }

    if (entry.isFile() && entry.name.endsWith('.html')) {
      files.push(fullPath);
    }
  }

  if (subDirPromises.length > 0) {
    const nestedLists = await Promise.all(subDirPromises);
    for (const nested of nestedLists) {
      files.push(...nested);
    }
  }

  return files;
}

export async function mapWithConcurrency(items, mapper, concurrency = DEFAULT_SCAN_CONCURRENCY) {
  if (items.length === 0) {
    return [];
  }

  const limit = Number.isFinite(concurrency) && concurrency >= 1
    ? Math.floor(concurrency)
    : DEFAULT_SCAN_CONCURRENCY;
  const workerCount = Math.min(limit, items.length);
  const results = new Array(items.length);
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < items.length) {
      const currentIndex = nextIndex;
      nextIndex += 1;
      results[currentIndex] = await mapper(items[currentIndex], currentIndex);
    }
  }

  const workers = Array.from({ length: workerCount }, () => worker());
  await Promise.all(workers);
  return results;
}

export async function readHtmlHead(filePath, maxBytes = DEFAULT_HEAD_BYTES) {
  const byteLimit = Number.isFinite(maxBytes) && maxBytes >= 1
    ? Math.floor(maxBytes)
    : DEFAULT_HEAD_BYTES;
  const handle = await fs.open(filePath, 'r');
  let prefix = '';
  let reachedEof = false;
  let foundHeadEnd = false;

  try {
    const buffer = Buffer.allocUnsafe(byteLimit);
    let totalRead = 0;

    while (totalRead < byteLimit) {
      const { bytesRead } = await handle.read(
        buffer,
        totalRead,
        byteLimit - totalRead,
        totalRead
      );

      if (bytesRead === 0) {
        reachedEof = true;
        break;
      }

      totalRead += bytesRead;
      prefix = buffer.subarray(0, totalRead).toString('utf8');

      if (/<\/head>/i.test(prefix)) {
        foundHeadEnd = true;
        break;
      }
    }
  } finally {
    await handle.close();
  }

  if (foundHeadEnd || reachedEof) {
    return prefix;
  }

  return fs.readFile(filePath, 'utf8');
}
