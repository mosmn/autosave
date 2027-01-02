import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const srcDir = path.join(projectRoot, 'src');
const distDir = path.join(projectRoot, 'dist');

function walkFiles(dir, predicate, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(fullPath, predicate, results);
    } else if (predicate(fullPath)) {
      results.push(fullPath);
    }
  }
  return results;
}

test('BaseLayout.astro removes external Google Fonts and uses local WOFF2 preloads', () => {
  const baseLayout = fs.readFileSync(path.join(srcDir, 'layouts/BaseLayout.astro'), 'utf8');

  assert.doesNotMatch(
    baseLayout,
    /fonts\.googleapis\.com|fonts\.gstatic\.com/i,
    'BaseLayout.astro must not reference external Google Fonts hosts'
  );
  assert.doesNotMatch(
    baseLayout,
    /<link[^>]+rel=["']stylesheet["'][^>]+font/i,
    'BaseLayout.astro must not load a synchronous external font stylesheet'
  );
  assert.match(
    baseLayout,
    /<link[^>]+rel=["']preload["'][^>]+as=["']font["'][^>]+type=["']font\/woff2["']/i,
    'BaseLayout.astro must preload local WOFF2 font assets'
  );
});

test('globals.css scopes --font-sans and --font-display by html[lang]', () => {
  const globalsCss = fs.readFileSync(path.join(srcDir, 'styles/globals.css'), 'utf8');

  const arBlock = globalsCss.match(/html\[lang=['"]ar['"]\]\s*\{([^}]*)\}/);
  const enBlock = globalsCss.match(/html\[lang=['"]en['"]\]\s*\{([^}]*)\}/);

  assert.ok(arBlock, 'globals.css must define an html[lang="ar"] rule');
  assert.ok(enBlock, 'globals.css must define an html[lang="en"] rule');

  assert.match(
    arBlock[1],
    /--font-sans:\s*['"]IBM Plex Sans Arabic['"]/,
    'html[lang="ar"] must place IBM Plex Sans Arabic first for --font-sans'
  );
  assert.match(
    arBlock[1],
    /--font-display:\s*['"]IBM Plex Sans Arabic['"]/,
    'html[lang="ar"] must place IBM Plex Sans Arabic first for --font-display'
  );
  assert.doesNotMatch(
    arBlock[1],
    /Source Serif 4|Outfit/,
    'html[lang="ar"] must not reference English-only font families'
  );

  assert.match(
    enBlock[1],
    /--font-sans:\s*['"]Source Serif 4['"]/,
    'html[lang="en"] must place Source Serif 4 first for --font-sans'
  );
  assert.match(
    enBlock[1],
    /--font-display:\s*['"]Outfit['"]/,
    'html[lang="en"] must place Outfit first for --font-display'
  );
  assert.doesNotMatch(
    enBlock[1],
    /IBM Plex Sans Arabic/,
    'html[lang="en"] must not reference IBM Plex Sans Arabic'
  );

  // Ensure no unscoped mixed font stack remains
  assert.doesNotMatch(
    globalsCss,
    /--font-(?:sans|display):[^;]*(?:Source Serif 4|Outfit)[^;]*IBM Plex Sans Arabic/,
    'globals.css must not define an unscoped global font stack mixing English fonts ahead of Arabic'
  );
});

test('HeroCarSvg.astro uses locale-aware font stacks', () => {
  const heroCarSvg = fs.readFileSync(
    path.join(srcDir, 'components/home/HeroCarSvg.astro'),
    'utf8'
  );

  assert.doesNotMatch(
    heroCarSvg,
    /font-family=["']Outfit,\s*sans-serif["']/,
    'HeroCarSvg.astro must not unconditionally hardcode Outfit'
  );
  assert.doesNotMatch(
    heroCarSvg,
    /font-family=["']'IBM Plex Sans Arabic',\s*sans-serif["']/,
    'HeroCarSvg.astro must not unconditionally hardcode IBM Plex Sans Arabic'
  );
});

test('Built dist/ output serves locale-scoped WOFF2 fonts with zero external Google Fonts', () => {
  assert.ok(
    fs.existsSync(distDir),
    'dist/ directory not found — run `pnpm build` before running `pnpm test`'
  );

  const astroAssetsDir = path.join(distDir, '_astro');
  const assetFiles = fs.readdirSync(astroAssetsDir);
  const woff2Files = assetFiles.filter((f) => f.endsWith('.woff2'));
  const legacyWoffFiles = assetFiles.filter((f) => f.endsWith('.woff'));

  assert.equal(legacyWoffFiles.length, 0, 'dist/_astro must not emit legacy .woff files');
  assert.ok(woff2Files.length > 0, 'dist/_astro must contain hashed .woff2 font assets');

  for (const fontFile of woff2Files) {
    assert.doesNotMatch(
      fontFile,
      /(?:-300-|italic|cyrillic|greek|vietnamese)/i,
      `Unexpected font subset/variant emitted: ${fontFile}`
    );
  }

  // Check all built CSS files for excluded weights, styles, or subsets
  const cssFiles = walkFiles(distDir, (f) => f.endsWith('.css'));
  for (const cssFile of cssFiles) {
    const css = fs.readFileSync(cssFile, 'utf8');
    assert.doesNotMatch(css, /fonts\.googleapis\.com|fonts\.gstatic\.com/i);
    assert.doesNotMatch(css, /cyrillic|greek|vietnamese/i);
    assert.doesNotMatch(css, /@font-face\{[^}]*font-weight:\s*300/i);
    assert.doesNotMatch(css, /@font-face\{[^}]*font-style:\s*italic/i);
  }

  const htmlFiles = walkFiles(distDir, (f) => f.endsWith('.html'));
  let arCount = 0;
  let enCount = 0;

  for (const htmlFile of htmlFiles) {
    const html = fs.readFileSync(htmlFile, 'utf8');
    const relPath = path.relative(distDir, htmlFile);

    // Every HTML file (including redirects) must have zero external Google Fonts links
    assert.doesNotMatch(
      html,
      /fonts\.googleapis\.com|fonts\.gstatic\.com/i,
      `External Google Fonts reference found in ${relPath}`
    );

    // Skip redirect stub pages and static verification files (e.g. google*.html)
    if (/<meta[^>]+http-equiv=["']refresh["']/i.test(html) || !/<html[\s>]/i.test(html)) {
      continue;
    }

    const langMatch = html.match(/<html[^>]+lang=["'](ar|en)["']/i);
    assert.ok(langMatch, `Missing html[lang] attribute in ${relPath}`);
    const lang = langMatch[1].toLowerCase();

    const preloads = [...html.matchAll(/<link[^>]+rel=["']preload["'][^>]+href=["']([^"']+\.woff2)["'][^>]*>/gi)].map(
      (m) => m[1]
    );
    assert.ok(preloads.length >= 1, `Expected at least one WOFF2 preload in ${relPath}`);

    const fontFaceBlocks = html.match(/@font-face\s*\{[^}]*\}/gi) || [];
    assert.ok(fontFaceBlocks.length >= 1, `Expected @font-face declarations in ${relPath}`);

    for (const block of fontFaceBlocks) {
      assert.match(block, /font-display:\s*swap/i, `Missing font-display: swap in ${relPath}`);
      assert.doesNotMatch(block, /font-weight:\s*300/i, `Weight 300 @font-face found in ${relPath}`);
      assert.doesNotMatch(block, /font-style:\s*italic/i, `Italic @font-face found in ${relPath}`);
      assert.doesNotMatch(block, /cyrillic|greek|vietnamese/i, `Excluded subset found in ${relPath}`);
    }

    const woff2Urls = [...html.matchAll(/(?:href=["']|url\()([^"')]+\.woff2)/gi)].map((m) => m[1]);
    assert.ok(woff2Urls.length >= 1, `Expected local WOFF2 URLs in ${relPath}`);

    for (const url of woff2Urls) {
      const normalized = url.replace(/^\/autosave\//, '/').replace(/^\//, '');
      assert.ok(
        fs.existsSync(path.join(distDir, normalized)),
        `Referenced WOFF2 asset does not exist on disk: ${url} in ${relPath}`
      );
    }

    if (lang === 'ar') {
      arCount += 1;
      for (const url of woff2Urls) {
        assert.match(
          url,
          /ibm-plex-sans-arabic-(?:arabic|latin)-(?:400|500|600|700)-normal/i,
          `Arabic page ${relPath} referenced non-Arabic font asset: ${url}`
        );
      }
      assert.doesNotMatch(
        html,
        /outfit-latin|source-serif-4-latin/i,
        `Arabic page ${relPath} must not reference English font assets`
      );
    } else {
      enCount += 1;
      for (const url of woff2Urls) {
        assert.match(
          url,
          /(?:outfit-latin-(?:400|500|600|700)|source-serif-4-latin-(?:400|500|600))-normal/i,
          `English page ${relPath} referenced unexpected font asset: ${url}`
        );
      }
      assert.doesNotMatch(
        html,
        /ibm-plex-sans-arabic/i,
        `English page ${relPath} must not reference Arabic font assets`
      );
    }
  }

  assert.ok(arCount >= 180, `Expected ~184 Arabic content pages, found ${arCount}`);
  assert.ok(enCount >= 180, `Expected ~184 English content pages, found ${enCount}`);
});
