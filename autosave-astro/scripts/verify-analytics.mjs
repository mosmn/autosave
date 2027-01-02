import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const backupRootDir = path.join(projectRoot, 'backup', 'noindex-pages');

async function listHtmlFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await listHtmlFiles(fullPath)));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      files.push(fullPath);
    }
  }

  return files;
}

function isRedirectShimPage(html) {
  return /<meta\s+http-equiv\s*=\s*["']refresh["']/i.test(html) && /<title>\s*Redirecting to:/i.test(html);
}

function isGoogleVerificationFile(filePath) {
  return /^google[a-z0-9]+\.html$/i.test(path.basename(filePath));
}

async function findLatestBackedUp404() {
  try {
    const entries = await fs.readdir(backupRootDir, { withFileTypes: true });
    const dirs = entries
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort()
      .reverse();

    for (const dir of dirs) {
      const candidate = path.join(backupRootDir, dir, '404.html');
      try {
        await fs.access(candidate);
        return candidate;
      } catch {
        // continue
      }
    }
  } catch {
    return null;
  }

  return null;
}

function auditHtml(html, label, { is404 = false } = {}) {
  const errors = [];

  const hasGtmJs = /gtm\.js/i.test(html);
  const hasGtmNoscript = /googletagmanager\.com\/ns\.html/i.test(html);
  const hasGtagJs = /googletagmanager\.com\/gtag\/js/i.test(html);
  const hasStaticGtagTag = /<script\b[^>]*\bsrc\s*=\s*["'][^"']*googletagmanager\.com\/gtag\/js/i.test(html);

  if (hasGtmJs || hasGtmNoscript) {
    errors.push(`${label}: contains legacy GTM loader or noscript iframe`);
  }

  if (hasGtmJs && hasGtagJs) {
    errors.push(`${label}: contains both gtm.js and gtag/js`);
  }

  if (hasStaticGtagTag) {
    errors.push(`${label}: loads gtag/js via a static <script src> tag instead of a deferred loader`);
  }

  const gtagMatches = html.match(/googletagmanager\.com\/gtag\/js/gi) ?? [];
  if (gtagMatches.length !== 1) {
    errors.push(`${label}: expected exactly 1 gtag/js reference, found ${gtagMatches.length}`);
  }

  const headMatch = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i);
  if (!headMatch) {
    errors.push(`${label}: missing <head> element`);
    return errors;
  }

  const headContent = headMatch[1];
  const charsetIndex = headContent.search(/<meta\s+charset\s*=\s*["']utf-8["'][^>]*>/i);
  const viewportIndex = headContent.search(/<meta\s+name\s*=\s*["']viewport["'][^>]*>/i);
  const titleIndex = headContent.search(/<title\b[^>]*>/i);
  const preconnectIndex = headContent.search(/<link\s+rel\s*=\s*["']preconnect["'][^>]*>/i);
  const analyticsIndex = headContent.search(/googletagmanager\.com\/gtag\/js/i);

  if (charsetIndex === -1) {
    errors.push(`${label}: missing <meta charset="UTF-8"> in <head>`);
  } else {
    const charsetByteOffset = Buffer.byteLength(headContent.slice(0, charsetIndex), 'utf8');
    if (charsetByteOffset >= 100) {
      errors.push(`${label}: <meta charset> starts at byte offset ${charsetByteOffset} inside <head> (expected < 100)`);
    }
  }

  if (viewportIndex === -1) {
    errors.push(`${label}: missing <meta name="viewport"> in <head>`);
  }

  if (titleIndex === -1) {
    errors.push(`${label}: missing <title> in <head>`);
  }

  if (analyticsIndex === -1) {
    errors.push(`${label}: analytics loader not found inside <head>`);
  } else {
    if (charsetIndex !== -1 && analyticsIndex < charsetIndex) {
      errors.push(`${label}: analytics script appears before <meta charset>`);
    }
    if (viewportIndex !== -1 && analyticsIndex < viewportIndex) {
      errors.push(`${label}: analytics script appears before <meta name="viewport">`);
    }
    if (titleIndex !== -1 && analyticsIndex < titleIndex) {
      errors.push(`${label}: analytics script appears before <title>`);
    }
    if (!is404) {
      if (preconnectIndex === -1) {
        errors.push(`${label}: missing <link rel="preconnect"> in <head>`);
      } else if (analyticsIndex < preconnectIndex) {
        errors.push(`${label}: analytics script appears before <link rel="preconnect">`);
      }
    }
  }

  return errors;
}

async function main() {
  try {
    await fs.access(distDir);
  } catch {
    throw new Error('dist directory not found. Run `pnpm build` first.');
  }

  const htmlFiles = await listHtmlFiles(distDir);
  const errors = [];
  let contentPagesAudited = 0;
  let skippedUtilityPages = 0;

  for (const filePath of htmlFiles) {
    const relPath = path.relative(distDir, filePath).split(path.sep).join('/');
    const html = await fs.readFile(filePath, 'utf8');

    if (isRedirectShimPage(html) || isGoogleVerificationFile(filePath)) {
      skippedUtilityPages += 1;
      continue;
    }

    contentPagesAudited += 1;
    errors.push(...auditHtml(html, relPath, { is404: relPath === '404.html' }));
  }

  let audited404Path = null;
  if (!htmlFiles.some((f) => path.relative(distDir, f) === '404.html')) {
    const backedUp404 = await findLatestBackedUp404();
    if (backedUp404) {
      audited404Path = path.relative(projectRoot, backedUp404).split(path.sep).join('/');
      const html404 = await fs.readFile(backedUp404, 'utf8');
      errors.push(...auditHtml(html404, audited404Path, { is404: true }));
    } else {
      errors.push('404.html not found in dist/ or backup/noindex-pages/');
    }
  } else {
    audited404Path = 'dist/404.html';
  }

  if (errors.length > 0) {
    console.error(`[verify-analytics] FAILED with ${errors.length} error(s):`);
    for (const err of errors.slice(0, 25)) {
      console.error(`  - ${err}`);
    }
    if (errors.length > 25) {
      console.error(`  ... and ${errors.length - 25} more.`);
    }
    process.exitCode = 1;
    return;
  }

  console.log(
    `[verify-analytics] PASSED: audited ${contentPagesAudited} content pages (${skippedUtilityPages} redirect/verification files skipped) and 404 page (${audited404Path}).`
  );
}

main().catch((err) => {
  console.error('[verify-analytics] failed:', err.message);
  process.exitCode = 1;
});
