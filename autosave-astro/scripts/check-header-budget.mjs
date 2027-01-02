import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');

const MAX_HEADER_BYTES = 10 * 1024; // 10 KB uncompressed cap (includes static top-bar WhatsApp CTA)
const MAX_HEADER_ELEMENTS = 50; // 50 DOM elements cap

const EMPTY_CONTAINER_IDS = [
  'desktop-menu-services',
  'desktop-menu-cars',
  'desktop-menu-tools',
  'mobile-menu',
];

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

function findContainerInnerHtml(headerHtml, containerId) {
  const openTagRegex = new RegExp(`<div\\b[^>]*\\bid=["']${containerId}["'][^>]*>`, 'i');
  const match = openTagRegex.exec(headerHtml);
  if (!match) {
    return null;
  }

  const startIndex = match.index + match[0].length;
  const tagRegex = /<\/?div\b[^>]*>/gi;
  tagRegex.lastIndex = startIndex;

  let depth = 1;
  let tagMatch;
  while ((tagMatch = tagRegex.exec(headerHtml)) !== null) {
    if (tagMatch[0].startsWith('</')) {
      depth -= 1;
      if (depth === 0) {
        return headerHtml.slice(startIndex, tagMatch.index);
      }
    } else if (!tagMatch[0].endsWith('/>')) {
      depth += 1;
    }
  }

  return null;
}

async function main() {
  try {
    await fs.access(distDir);
  } catch {
    console.error('[header-budget] dist directory not found. Run `pnpm build` first.');
    process.exitCode = 1;
    return;
  }

  const htmlFiles = await listHtmlFiles(distDir);
  let checkedPages = 0;
  let minBytes = Infinity;
  let maxBytes = 0;
  let totalBytes = 0;
  let minElements = Infinity;
  let maxElements = 0;
  const violations = [];

  for (const filePath of htmlFiles) {
    const html = await fs.readFile(filePath, 'utf8');
    const headerMatch = html.match(/<header\b[^>]*data-site-header[^>]*>[\s\S]*?<\/header>/i);
    if (!headerMatch) {
      continue;
    }

    checkedPages += 1;
    const headerHtml = headerMatch[0];
    const relPath = path.relative(distDir, filePath).split(path.sep).join('/');
    const bytes = Buffer.byteLength(headerHtml, 'utf8');
    const elements = (headerHtml.match(/<[a-z][a-z0-9-]*\b/gi) ?? []).length;

    minBytes = Math.min(minBytes, bytes);
    maxBytes = Math.max(maxBytes, bytes);
    totalBytes += bytes;
    minElements = Math.min(minElements, elements);
    maxElements = Math.max(maxElements, elements);

    if (bytes > MAX_HEADER_BYTES) {
      violations.push(`${relPath}: <header> is ${bytes} B (cap: ${MAX_HEADER_BYTES} B)`);
    }

    if (elements > MAX_HEADER_ELEMENTS) {
      violations.push(`${relPath}: <header> has ${elements} DOM elements (cap: ${MAX_HEADER_ELEMENTS})`);
    }

    for (const containerId of EMPTY_CONTAINER_IDS) {
      const inner = findContainerInnerHtml(headerHtml, containerId);
      if (inner === null) {
        violations.push(`${relPath}: missing mount container #${containerId}`);
      } else if (inner.trim().length > 0) {
        violations.push(
          `${relPath}: #${containerId} contains static hidden markup (${Buffer.byteLength(inner, 'utf8')} B)`
        );
      }
    }

    if (/data-mobile-submenu/i.test(headerHtml)) {
      violations.push(`${relPath}: static mobile submenu markup detected inside <header>`);
    }
  }

  if (checkedPages === 0) {
    console.error('[header-budget] no pages with [data-site-header] found in dist/.');
    process.exitCode = 1;
    return;
  }

  const totalMiB = (totalBytes / (1024 * 1024)).toFixed(2);
  console.log(
    `[header-budget] checked ${checkedPages} page(s): ${minBytes}-${maxBytes} B (cap ${MAX_HEADER_BYTES} B), ${minElements}-${maxElements} elements (cap ${MAX_HEADER_ELEMENTS}), total ${totalMiB} MiB.`
  );

  if (violations.length > 0) {
    console.error(`[header-budget] FAILED with ${violations.length} violation(s):`);
    for (const msg of violations.slice(0, 20)) {
      console.error(`  - ${msg}`);
    }
    if (violations.length > 20) {
      console.error(`  ... and ${violations.length - 20} more.`);
    }
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error('[header-budget] failed:', error);
  process.exitCode = 1;
});
