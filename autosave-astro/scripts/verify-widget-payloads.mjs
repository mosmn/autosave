import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');

const FORBIDDEN_HTML_ATTR_REGEX = /\bdata-(specs|tree|tiers|services)\s*=/i;

const EXPECTED_JSON_FILES = [
  {
    name: 'freon-specs-ar.json',
    forbiddenKeys: [
      'brandNameAr',
      'brandNameEn',
      'modelNameAr',
      'modelNameEn',
      'defaultGeneration',
      'acSystemOverviewAr',
      'acSystemOverviewEn',
      'commonAcIssuesAr',
      'commonAcIssuesEn',
      'faqs',
      'notesAr',
      'notesEn',
    ],
  },
  {
    name: 'freon-specs-en.json',
    forbiddenKeys: [
      'brandNameAr',
      'brandNameEn',
      'modelNameAr',
      'modelNameEn',
      'defaultGeneration',
      'acSystemOverviewAr',
      'acSystemOverviewEn',
      'commonAcIssuesAr',
      'commonAcIssuesEn',
      'faqs',
      'notesAr',
      'notesEn',
    ],
  },
  {
    name: 'diagnostic-tree-ar.json',
    forbiddenKeys: [
      'icon',
      'shortDescAr',
      'shortDescEn',
      'titleAr',
      'titleEn',
      'questionAr',
      'questionEn',
      'labelAr',
      'labelEn',
      'primaryCauseAr',
      'primaryCauseEn',
      'costEstimateAr',
      'costEstimateEn',
      'explanationAr',
      'explanationEn',
      'diyCheckAr',
      'diyCheckEn',
      'warningAr',
      'warningEn',
    ],
  },
  {
    name: 'diagnostic-tree-en.json',
    forbiddenKeys: [
      'icon',
      'shortDescAr',
      'shortDescEn',
      'titleAr',
      'titleEn',
      'questionAr',
      'questionEn',
      'labelAr',
      'labelEn',
      'primaryCauseAr',
      'primaryCauseEn',
      'costEstimateAr',
      'costEstimateEn',
      'explanationAr',
      'explanationEn',
      'diyCheckAr',
      'diyCheckEn',
      'warningAr',
      'warningEn',
    ],
  },
  {
    name: 'repair-pricing-ar.json',
    forbiddenKeys: [
      'nameAr',
      'nameEn',
      'examplesAr',
      'examplesEn',
      'descriptionAr',
      'descriptionEn',
      'durationHoursAr',
      'durationHoursEn',
      'warrantyAr',
      'warrantyEn',
    ],
  },
  {
    name: 'repair-pricing-en.json',
    forbiddenKeys: [
      'nameAr',
      'nameEn',
      'examplesAr',
      'examplesEn',
      'descriptionAr',
      'descriptionEn',
      'durationHoursAr',
      'durationHoursEn',
      'warrantyAr',
      'warrantyEn',
    ],
  },
];

async function listFilesByExtension(dir, extension) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await listFilesByExtension(fullPath, extension)));
      continue;
    }
    if (entry.isFile() && entry.name.endsWith(extension)) {
      files.push(fullPath);
    }
  }

  return files;
}

function collectObjectKeys(value, keys = new Set()) {
  if (Array.isArray(value)) {
    for (const item of value) {
      collectObjectKeys(item, keys);
    }
  } else if (value && typeof value === 'object') {
    for (const [key, nested] of Object.entries(value)) {
      keys.add(key);
      collectObjectKeys(nested, keys);
    }
  }
  return keys;
}

async function main() {
  try {
    await fs.access(distDir);
  } catch {
    throw new Error('dist directory not found. Run `astro build` first.');
  }

  const errors = [];

  // 1. Verify all 6 static JSON endpoints exist, parse cleanly, and contain no stripped keys
  const dataDir = path.join(distDir, 'data');
  for (const spec of EXPECTED_JSON_FILES) {
    const filePath = path.join(dataDir, spec.name);
    try {
      const raw = await fs.readFile(filePath, 'utf8');
      const parsed = JSON.parse(raw);
      const keys = collectObjectKeys(parsed);
      const leakedKeys = spec.forbiddenKeys.filter((k) => keys.has(k));
      if (leakedKeys.length > 0) {
        errors.push(`dist/data/${spec.name} contains stripped/bilingual keys: ${leakedKeys.join(', ')}`);
      }
    } catch (err) {
      errors.push(`Missing or invalid JSON endpoint dist/data/${spec.name}: ${err.message}`);
    }
  }

  // 2. Verify no built HTML file contains inline widget JSON attributes
  const htmlFiles = await listFilesByExtension(distDir, '.html');
  for (const filePath of htmlFiles) {
    const html = await fs.readFile(filePath, 'utf8');
    const match = html.match(FORBIDDEN_HTML_ATTR_REGEX);
    if (match) {
      const rel = path.relative(distDir, filePath).split(path.sep).join('/');
      errors.push(`Inline widget payload attribute "${match[0]}" found in dist/${rel}`);
    }
  }

  // 3. Verify XML sitemaps do not include /data/*.json endpoints
  const entries = await fs.readdir(distDir, { withFileTypes: true });
  const sitemapFiles = entries
    .filter((entry) => entry.isFile() && /^sitemap.*\.xml$/i.test(entry.name))
    .map((entry) => path.join(distDir, entry.name));

  for (const sitemapPath of sitemapFiles) {
    const xml = await fs.readFile(sitemapPath, 'utf8');
    if (/\/data\/[^<]*\.json/i.test(xml)) {
      errors.push(`Sitemap ${path.basename(sitemapPath)} unexpectedly references /data/*.json`);
    }
  }

  if (errors.length > 0) {
    console.error('[verify-widget-payloads] FAILED:');
    for (const error of errors) {
      console.error(` - ${error}`);
    }
    process.exit(1);
  }

  console.log(
    `[verify-widget-payloads] OK: verified ${EXPECTED_JSON_FILES.length} JSON endpoints and ${htmlFiles.length} HTML pages (0 inline widget JSON attributes).`
  );
}

main().catch((error) => {
  console.error('[verify-widget-payloads] ERROR:', error.message);
  process.exit(1);
});
