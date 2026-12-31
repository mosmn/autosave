import assert from 'node:assert/strict';
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  DEFAULT_HEAD_BYTES,
  hasNoindexMeta,
  isRedirectShimPage,
  listHtmlFiles,
  mapWithConcurrency,
  readHtmlHead,
} from '../lib/html-noindex-scan.mjs';
import { runNoindexCleanup } from '../move-noindex-to-backup.mjs';
import { prepareDistDeploy, validateDeployDirNoNoindex } from '../prepare-dist-deploy.mjs';

async function withTempDir(fn) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'autosave-noindex-test-'));
  try {
    return await fn(dir);
  } finally {
    await fs.rm(dir, { recursive: true, force: true });
  }
}

async function writeFixture(baseDir, relativePath, content) {
  const fullPath = path.join(baseDir, relativePath);
  await fs.mkdir(path.dirname(fullPath), { recursive: true });
  await fs.writeFile(fullPath, content, 'utf8');
  return fullPath;
}

test('listHtmlFiles finds nested HTML files and ignores non-HTML files', async () => {
  await withTempDir(async (dir) => {
    await writeFixture(dir, 'index.html', '<html><head></head><body>home</body></html>');
    await writeFixture(dir, 'blog/post/index.html', '<html><head></head><body>post</body></html>');
    await writeFixture(dir, 'en/about/index.html', '<html><head></head><body>about</body></html>');
    await writeFixture(dir, 'sitemap-0.xml', '<urlset></urlset>');
    await writeFixture(dir, 'assets/app.js', 'console.log(1);');

    const files = (await listHtmlFiles(dir))
      .map((filePath) => path.relative(dir, filePath).split(path.sep).join('/'))
      .sort();

    assert.deepEqual(files, [
      'blog/post/index.html',
      'en/about/index.html',
      'index.html',
    ]);
  });
});

test('mapWithConcurrency bounds parallelism and preserves output order', async () => {
  const items = Array.from({ length: 20 }, (_, index) => index);
  let active = 0;
  let maxActive = 0;

  const results = await mapWithConcurrency(
    items,
    async (value) => {
      active += 1;
      maxActive = Math.max(maxActive, active);
      await new Promise((resolve) => setTimeout(resolve, (value % 4) * 2));
      active -= 1;
      return value * 10;
    },
    4
  );

  assert.ok(maxActive <= 4, `expected max concurrency <= 4, got ${maxActive}`);
  assert.deepEqual(
    results,
    items.map((value) => value * 10)
  );
  assert.deepEqual(await mapWithConcurrency([], async () => 1, 4), []);
});

test('readHtmlHead reads only prefix when </head> is within 8192 bytes', async () => {
  await withTempDir(async (dir) => {
    const bodyPadding = 'x'.repeat(25_000);
    const html = `<!doctype html><html><head><meta name="robots" content="noindex, follow"></head><body>${bodyPadding}</body></html>`;
    const filePath = await writeFixture(dir, 'large-body.html', html);

    const head = await readHtmlHead(filePath, DEFAULT_HEAD_BYTES);

    assert.ok(head.length <= DEFAULT_HEAD_BYTES, 'expected prefix-only read');
    assert.equal(hasNoindexMeta(head), true);
    assert.equal(isRedirectShimPage(head), false);
  });
});

test('readHtmlHead falls back to full fs.readFile when </head> exceeds 8192 bytes', async () => {
  await withTempDir(async (dir) => {
    const headPadding = 'a'.repeat(DEFAULT_HEAD_BYTES + 512);
    const html = `<!doctype html><html><head><!-- ${headPadding} --><meta name="robots" content="noindex"></head><body>ok</body></html>`;
    const filePath = await writeFixture(dir, 'long-head.html', html);

    const content = await readHtmlHead(filePath, DEFAULT_HEAD_BYTES);

    assert.equal(content.length, html.length);
    assert.equal(hasNoindexMeta(content), true);
  });
});

test('readHtmlHead handles HTML omitting </head> both below and above 8192 bytes', async () => {
  await withTempDir(async (dir) => {
    const shortHtml = '<meta name="robots" content="noindex"><p>no head close tag</p>';
    const shortPath = await writeFixture(dir, 'short-no-head.html', shortHtml);
    assert.equal(hasNoindexMeta(await readHtmlHead(shortPath, DEFAULT_HEAD_BYTES)), true);

    const longPadding = 'b'.repeat(DEFAULT_HEAD_BYTES + 256);
    const longHtml = `<!-- ${longPadding} --><meta name="robots" content="noindex">`;
    const longPath = await writeFixture(dir, 'long-no-head.html', longHtml);
    assert.equal(hasNoindexMeta(await readHtmlHead(longPath, DEFAULT_HEAD_BYTES)), true);
  });
});

test('hasNoindexMeta and isRedirectShimPage classify redirect shims and normal pages accurately', () => {
  const redirectShim = `<!doctype html><html><head><meta http-equiv="refresh" content="0;url=/new/"><meta name="robots" content="noindex"><title>Redirecting to: /new/</title></head><body></body></html>`;
  const noindexPage = `<!doctype html><html><head><meta name="robots" content="noindex, follow"><title>Private</title></head><body></body></html>`;
  const indexablePage = `<!doctype html><html><head><meta name="robots" content="index, follow"><title>Home</title></head><body></body></html>`;

  assert.equal(hasNoindexMeta(redirectShim), true);
  assert.equal(isRedirectShimPage(redirectShim), true);

  assert.equal(hasNoindexMeta(noindexPage), true);
  assert.equal(isRedirectShimPage(noindexPage), false);

  assert.equal(hasNoindexMeta(indexablePage), false);
  assert.equal(isRedirectShimPage(indexablePage), false);
});

test('runNoindexCleanup moves non-redirect noindex pages deterministically, keeps redirect shims and /car-ac/ routes, and writes status report', async () => {
  await withTempDir(async (projectRoot) => {
    const distDir = path.join(projectRoot, 'dist');
    const reportPath = path.join(projectRoot, '.astro', 'noindex-cleanup-status.json');

    await writeFixture(
      distDir,
      'index.html',
      '<!doctype html><html><head><title>Home</title></head><body>ok</body></html>'
    );
    await writeFixture(
      distDir,
      'z-page/index.html',
      '<!doctype html><html><head><meta name="robots" content="noindex"></head><body>z</body></html>'
    );
    await writeFixture(
      distDir,
      'a-page/index.html',
      '<!doctype html><html><head><meta name="robots" content="noindex, nofollow"></head><body>a</body></html>'
    );
    await writeFixture(
      distDir,
      'old-url/index.html',
      '<!doctype html><html><head><meta http-equiv="refresh" content="0;url=/"><meta name="robots" content="noindex"><title>Redirecting to: /</title></head><body></body></html>'
    );
    await writeFixture(
      distDir,
      'car-ac/riyadh/index.html',
      '<!doctype html><html><head><meta name="robots" content="noindex, follow"></head><body>car-ac</body></html>'
    );
    await writeFixture(
      distDir,
      'en/car-ac/jeddah/index.html',
      '<!doctype html><html><head><meta name="robots" content="noindex, follow"></head><body>en car-ac</body></html>'
    );
    await writeFixture(
      distDir,
      'sitemap-0.xml',
      [
        '<urlset>',
        '<url><loc>https://autosaveks.com/</loc></url>',
        '<url><loc>https://autosaveks.com/a-page/</loc></url>',
        '<url><loc>https://autosaveks.com/car-ac/riyadh/</loc></url>',
        '<url><loc>https://autosaveks.com/en/car-ac/jeddah/</loc></url>',
        '</urlset>',
      ].join('')
    );

    const result = await runNoindexCleanup({ projectRoot });

    assert.equal(result.scannedFiles, 6);
    assert.deepEqual(
      result.moved.map((entry) => entry.source),
      ['a-page/index.html', 'z-page/index.html']
    );
    assert.deepEqual(result.remainingNoindexPaths, [
      'car-ac/riyadh/index.html',
      'en/car-ac/jeddah/index.html',
    ]);

    // Moved pages are removed from dist, while redirect shim and /car-ac/ pages stay live.
    await assert.rejects(fs.access(path.join(distDir, 'a-page/index.html')));
    await assert.rejects(fs.access(path.join(distDir, 'z-page/index.html')));
    await fs.access(path.join(distDir, 'old-url/index.html'));
    await fs.access(path.join(distDir, 'car-ac/riyadh/index.html'));
    await fs.access(path.join(distDir, 'en/car-ac/jeddah/index.html'));

    // Sitemap removes both moved routes and kept /car-ac/ routes.
    const sitemap = await fs.readFile(path.join(distDir, 'sitemap-0.xml'), 'utf8');
    assert.match(sitemap, /https:\/\/autosaveks\.com\//);
    assert.doesNotMatch(sitemap, /a-page/);
    assert.doesNotMatch(sitemap, /car-ac\/riyadh/);
    assert.doesNotMatch(sitemap, /en\/car-ac\/jeddah/);

    // Manifest entries are deterministically sorted.
    const manifest = JSON.parse(
      await fs.readFile(path.join(result.runBackupDir, 'manifest.json'), 'utf8')
    );
    assert.deepEqual(
      manifest.moved.map((entry) => entry.source),
      ['a-page/index.html', 'z-page/index.html']
    );

    // Report records remaining /car-ac/ noindex paths, so deploy validation still fails with exact error.
    const report = JSON.parse(await fs.readFile(reportPath, 'utf8'));
    assert.deepEqual(report.remainingNoindexPaths, [
      'car-ac/riyadh/index.html',
      'en/car-ac/jeddah/index.html',
    ]);

    await assert.rejects(
      prepareDistDeploy({ projectRoot, useCleanupReport: true }),
      /deploy-dist contains noindex pages:\n - car-ac\/riyadh\/index\.html\n - en\/car-ac\/jeddah\/index\.html/
    );
  });
});

test('prepareDistDeploy supports --use-cleanup-report fast path and falls back to parallel head scan when omitted or stale', async () => {
  await withTempDir(async (projectRoot) => {
    const distDir = path.join(projectRoot, 'dist');
    const reportPath = path.join(projectRoot, '.astro', 'noindex-cleanup-status.json');

    await writeFixture(
      distDir,
      'index.html',
      '<!doctype html><html><head><title>Home</title></head><body>ok</body></html>'
    );
    await writeFixture(
      distDir,
      'redirect/index.html',
      '<!doctype html><html><head><meta http-equiv="refresh" content="0;url=/"><meta name="robots" content="noindex"><title>Redirecting to: /</title></head><body></body></html>'
    );

    await runNoindexCleanup({ projectRoot });

    // Fast path: uses fresh cleanup report and skips full scan.
    const fastValidation = await prepareDistDeploy({ projectRoot, useCleanupReport: true });
    assert.equal(fastValidation.usedCleanupReport, true);
    assert.equal(fastValidation.scannedFiles, 0);

    // Standalone validation (flag omitted): runs parallel head scan.
    const standaloneValidation = await prepareDistDeploy({ projectRoot, useCleanupReport: false });
    assert.equal(standaloneValidation.usedCleanupReport, false);
    assert.equal(standaloneValidation.scannedFiles, 2);

    // Stale report falls back to parallel head scan and catches newly added noindex page.
    await writeFixture(
      distDir,
      'leaked/index.html',
      '<!doctype html><html><head><meta name="robots" content="noindex"></head><body>leaked</body></html>'
    );
    await writeFixture(
      reportPath,
      '',
      JSON.stringify({
        generatedAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
        scannedFiles: 2,
        movedCount: 0,
        remainingNoindexPaths: [],
      })
    );

    await assert.rejects(
      prepareDistDeploy({ projectRoot, useCleanupReport: true }),
      /deploy-dist contains noindex pages:\n - leaked\/index\.html/
    );

    // Missing report also falls back to parallel head scan.
    await fs.rm(reportPath, { force: true });
    await assert.rejects(
      validateDeployDirNoNoindex({ projectRoot, useCleanupReport: true }),
      /deploy-dist contains noindex pages:\n - leaked\/index\.html/
    );
  });
});
