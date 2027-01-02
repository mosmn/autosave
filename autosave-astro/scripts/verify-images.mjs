import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const astroAssetsDir = path.join(distDir, '_astro');
const publicImagesDir = path.join(projectRoot, 'public', 'images');

const BASELINE = {
  commit: '8890467',
  footerBytes: 1_041_848, // 1,017.4 KiB
  pages: {
    '/': 3_114_271, // 2.97 MiB
    '/en/': 3_114_271, // 2.97 MiB
    '/workshop/': 4_215_276, // 4.02 MiB
    '/blog/': 4_309_647, // 4.11 MiB
  },
  pictureTags: 0,
  srcsetAttrs: 0,
  publicImagesBytes: 28_877_783, // 27.54 MiB
};

const MAX_RAW_PUBLIC_IMAGE_BYTES = 100 * 1024;
const MAX_FOOTER_BYTES = 50 * 1024;
const MIN_REDUCTION_RATIO = 0.75;

async function listFiles(dir, predicate) {
  const results = [];
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return results;
  }

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await listFiles(fullPath, predicate)));
    } else if (entry.isFile() && (!predicate || predicate(fullPath))) {
      results.push(fullPath);
    }
  }
  return results;
}

function stripBasePrefix(urlPath) {
  const clean = urlPath.split('?')[0].split('#')[0];
  if (clean.startsWith('/autosave/')) {
    return clean.slice('/autosave'.length);
  }
  return clean;
}

function parseSrcsetEntries(srcset) {
  return srcset
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const [url, descriptor] = part.split(/\s+/);
      const widthMatch = descriptor?.match(/^(\d+)w$/);
      return {
        url: stripBasePrefix(url),
        width: widthMatch ? Number(widthMatch[1]) : 0,
      };
    });
}

async function getDistFileSize(urlPath) {
  const rel = stripBasePrefix(urlPath).replace(/^\/+/, '');
  const fullPath = path.join(distDir, rel);
  try {
    const stat = await fs.stat(fullPath);
    return stat.size;
  } catch {
    return null;
  }
}

function stripTemplates(html) {
  return html.replace(/<template\b[\s\S]*?<\/template>/gi, '');
}

/**
 * Estimate raster transfer bytes for an HTML fragment by picking the preferred
 * modern format (AVIF, falling back to WebP, then img src) and selecting the
 * smallest candidate >= the img's declared width attribute (or largest available).
 */
async function measureHtmlRasterBytes(html, { excludeTemplates = true } = {}) {
  const sourceHtml = excludeTemplates ? stripTemplates(html) : html;
  const uniqueUrls = new Set();

  const pictureRegex = /<picture\b[^>]*>([\s\S]*?)<\/picture>/gi;
  let match;
  while ((match = pictureRegex.exec(sourceHtml)) !== null) {
    const inner = match[1];
    const imgMatch = inner.match(/<img\b[^>]*>/i);
    const imgTag = imgMatch ? imgMatch[0] : '';
    const widthMatch = imgTag.match(/\bwidth\s*=\s*["']?(\d+)["']?/i);
    const targetWidth = widthMatch ? Number(widthMatch[1]) : 0;

    const sources = [...inner.matchAll(/<source\b[^>]*>/gi)].map((m) => m[0]);
    const avifSource = sources.find((s) => /type\s*=\s*["']image\/avif["']/i.test(s));
    const webpSource = sources.find((s) => /type\s*=\s*["']image\/webp["']/i.test(s));
    const preferredSource = avifSource ?? webpSource;

    if (preferredSource) {
      const srcsetMatch = preferredSource.match(/\bsrcset\s*=\s*["']([^"']+)["']/i);
      if (srcsetMatch) {
        const candidates = parseSrcsetEntries(srcsetMatch[1]).sort((a, b) => a.width - b.width);
        const chosen =
          candidates.find((c) => targetWidth > 0 && c.width >= targetWidth) ??
          candidates[candidates.length - 1];
        if (chosen?.url) {
          uniqueUrls.add(chosen.url);
          continue;
        }
      }
    }

    const srcMatch = imgTag.match(/\bsrc\s*=\s*["']([^"']+)["']/i);
    if (srcMatch && /\.(png|jpe?g|webp|avif)$/i.test(srcMatch[1].split('?')[0])) {
      uniqueUrls.add(stripBasePrefix(srcMatch[1]));
    }
  }

  // Also capture standalone raster <img> tags outside <picture>
  const withoutPictures = sourceHtml.replace(pictureRegex, '');
  for (const imgMatch of withoutPictures.matchAll(/<img\b[^>]*>/gi)) {
    const srcMatch = imgMatch[0].match(/\bsrc\s*=\s*["']([^"']+)["']/i);
    if (srcMatch && /\.(png|jpe?g|webp|avif)$/i.test(srcMatch[1].split('?')[0])) {
      uniqueUrls.add(stripBasePrefix(srcMatch[1]));
    }
  }

  let totalBytes = 0;
  for (const url of uniqueUrls) {
    const size = await getDistFileSize(url);
    if (size !== null) {
      totalBytes += size;
    }
  }

  return { totalBytes, count: uniqueUrls.size, urls: [...uniqueUrls] };
}

function formatKiB(bytes) {
  return `${(bytes / 1024).toFixed(1)} KiB`;
}

function formatMiB(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MiB`;
}

async function main() {
  const errors = [];

  // 1. Verify dist/_astro contains optimized AVIF/WebP images
  const astroFiles = await listFiles(astroAssetsDir);
  const avifFiles = astroFiles.filter((f) => f.endsWith('.avif'));
  const webpFiles = astroFiles.filter((f) => f.endsWith('.webp'));
  const optimizedCount = avifFiles.length + webpFiles.length;

  if (optimizedCount === 0) {
    errors.push('dist/_astro/ contains zero optimized AVIF or WebP images.');
  }

  // 2. Verify public/images and dist/images have zero leftover files
  const remainingPublicImages = await listFiles(publicImagesDir);
  const remainingDistImages = await listFiles(path.join(distDir, 'images'));
  if (remainingPublicImages.length > 0) {
    errors.push(`public/images/ still contains ${remainingPublicImages.length} file(s).`);
  }
  if (remainingDistImages.length > 0) {
    errors.push(`dist/images/ still contains ${remainingDistImages.length} unreferenced file(s).`);
  }

  // 3. Scan all rendered HTML pages for unoptimized /images/ PNG/JPEG > 100 KiB & count <picture>/srcset
  const htmlFiles = await listFiles(distDir, (f) => f.endsWith('.html'));
  let totalPictureTags = 0;
  let totalSrcsetAttrs = 0;

  for (const filePath of htmlFiles) {
    const html = await fs.readFile(filePath, 'utf8');
    const relPath = path.relative(distDir, filePath).split(path.sep).join('/');

    totalPictureTags += (html.match(/<picture\b/gi) ?? []).length;
    totalSrcsetAttrs += (html.match(/\bsrcset\s*=/gi) ?? []).length;

    const rawImageRefs = html.match(/(?:\/autosave)?\/images\/[^"'\s)<>]+\.(?:png|jpe?g)/gi) ?? [];
    for (const ref of new Set(rawImageRefs)) {
      const size = await getDistFileSize(ref);
      if (size === null || size > MAX_RAW_PUBLIC_IMAGE_BYTES) {
        errors.push(
          `${relPath} references unoptimized or missing raw image ${ref}${
            size !== null ? ` (${formatKiB(size)})` : ' (missing)'
          }`
        );
      }
    }
  }

  if (totalPictureTags === 0 || totalSrcsetAttrs === 0) {
    errors.push(
      `Expected responsive <picture> and srcset output, found ${totalPictureTags} <picture> tags and ${totalSrcsetAttrs} srcset attributes.`
    );
  }

function isRedirectShimPage(html) {
  return /<meta\s+http-equiv\s*=\s*["']refresh["']/i.test(html) && /<title>\s*Redirecting to:/i.test(html);
}

  // 4. Verify all BlogPosting JSON-LD scripts have valid absolute image URLs
  const blogPostHtmlFiles = [];
  for (const filePath of htmlFiles) {
    const rel = path.relative(distDir, filePath).split(path.sep).join('/');
    if (!/^(?:en\/)?blog\/[^/]+\/index\.html$/.test(rel)) continue;
    const html = await fs.readFile(filePath, 'utf8');
    if (isRedirectShimPage(html)) continue;
    blogPostHtmlFiles.push(filePath);
  }

  if (blogPostHtmlFiles.length === 0) {
    errors.push('No built blog post HTML pages found under dist/blog/*/index.html or dist/en/blog/*/index.html.');
  }

  for (const filePath of blogPostHtmlFiles) {
    const html = await fs.readFile(filePath, 'utf8');
    const rel = path.relative(distDir, filePath).split(path.sep).join('/');
    const scripts = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
    let foundBlogPosting = false;

    for (const s of scripts) {
      let data;
      try {
        data = JSON.parse(s[1]);
      } catch {
        continue;
      }
      if (data['@type'] === 'BlogPosting') {
        foundBlogPosting = true;
        const imgUrl = data.image;
        if (typeof imgUrl !== 'string' || !/^https?:\/\//.test(imgUrl)) {
          errors.push(`${rel} BlogPosting JSON-LD has invalid image URL: ${JSON.stringify(imgUrl)}`);
        } else {
          const pathname = new URL(imgUrl).pathname;
          const size = await getDistFileSize(pathname);
          if (size === null) {
            errors.push(`${rel} BlogPosting JSON-LD image URL does not exist in dist/: ${imgUrl}`);
          }
        }
      }
    }

    if (!foundBlogPosting) {
      errors.push(`${rel} is missing a BlogPosting JSON-LD script.`);
    }
  }

  // 5. Before-and-after comparison on footer & key pages
  const homeHtml = await fs.readFile(path.join(distDir, 'index.html'), 'utf8');
  const footerMatch = homeHtml.match(/<footer\b[\s\S]*?<\/footer>/i);
  const footerMetrics = footerMatch
    ? await measureHtmlRasterBytes(footerMatch[0])
    : { totalBytes: 0, count: 0 };

  if (footerMetrics.totalBytes >= MAX_FOOTER_BYTES) {
    errors.push(
      `Footer raster transfer ${formatKiB(footerMetrics.totalBytes)} exceeds ${formatKiB(MAX_FOOTER_BYTES)} limit.`
    );
  }

  const pageChecks = [
    { route: '/', file: path.join(distDir, 'index.html') },
    { route: '/en/', file: path.join(distDir, 'en', 'index.html') },
    { route: '/workshop/', file: path.join(distDir, 'workshop', 'index.html') },
    { route: '/blog/', file: path.join(distDir, 'blog', 'index.html') },
  ];

  console.log('\n[verify-images] Before vs. After Image Optimization Report');
  console.log(`  Baseline commit: ${BASELINE.commit}`);
  console.log(`  Optimized assets in dist/_astro/: ${avifFiles.length} AVIF, ${webpFiles.length} WebP (${optimizedCount} total)`);
  console.log(`  HTML output: ${totalPictureTags} <picture> tags, ${totalSrcsetAttrs} srcset attributes across ${htmlFiles.length} pages`);
  console.log(`  public/images/: ${formatMiB(BASELINE.publicImagesBytes)} -> 0.00 MiB (${remainingPublicImages.length} files)`);
  console.log(
    `  Footer logos: ${formatKiB(BASELINE.footerBytes)} -> ${formatKiB(footerMetrics.totalBytes)} (-${(
      (1 - footerMetrics.totalBytes / BASELINE.footerBytes) *
      100
    ).toFixed(1)}%)`
  );

  for (const { route, file } of pageChecks) {
    const html = await fs.readFile(file, 'utf8');
    const metrics = await measureHtmlRasterBytes(html, { excludeTemplates: true });
    const baselineBytes = BASELINE.pages[route];
    const reduction = 1 - metrics.totalBytes / baselineBytes;

    console.log(
      `  Page ${route.padEnd(11)} ${formatMiB(baselineBytes)} -> ${formatKiB(metrics.totalBytes)} (-${(
        reduction * 100
      ).toFixed(1)}%, ${metrics.count} unique raster images)`
    );

    if (reduction < MIN_REDUCTION_RATIO) {
      errors.push(
        `Page ${route} reduction ${(reduction * 100).toFixed(1)}% is below required 75% threshold.`
      );
    }
  }

  console.log(`  BlogPosting JSON-LD validated: ${blogPostHtmlFiles.length} post pages\n`);

  if (errors.length > 0) {
    throw new Error(`Image verification failed:\n${errors.map((e) => ` - ${e}`).join('\n')}`);
  }

  console.log('[verify-images] All image optimization and regression checks passed.');
}

main().catch((error) => {
  console.error('[verify-images] ERROR:', error.message);
  process.exitCode = 1;
});
