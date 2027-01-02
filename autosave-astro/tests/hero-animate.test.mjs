import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const globalsCssPath = path.join(rootDir, 'src', 'styles', 'globals.css');
const distAstroDir = path.join(rootDir, 'dist', '_astro');

/**
 * Strip CSS comments so regexes and block parsers only inspect live rules.
 */
function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

/**
 * Extract all balanced `{ ... }` block bodies matching a header regex.
 */
function extractAtRuleBlocks(css, headerRegex) {
  const cleaned = stripComments(css);
  const blocks = [];
  const flags = headerRegex.flags.includes('g') ? headerRegex.flags : `${headerRegex.flags}g`;
  const re = new RegExp(headerRegex.source, flags);

  let match;
  while ((match = re.exec(cleaned)) !== null) {
    const openBraceIndex = cleaned.indexOf('{', match.index + match[0].length - 1);
    if (openBraceIndex === -1) continue;

    let depth = 0;
    let i = openBraceIndex;
    for (; i < cleaned.length; i++) {
      if (cleaned[i] === '{') depth++;
      else if (cleaned[i] === '}') {
        depth--;
        if (depth === 0) break;
      }
    }
    if (depth === 0) {
      blocks.push(cleaned.slice(openBraceIndex + 1, i));
    }
  }
  return blocks;
}

/**
 * Extract declaration blocks for a specific CSS class selector (e.g. `.hero-animate-delay-1`).
 */
function extractClassDeclarations(css, className) {
  const cleaned = stripComments(css);
  const escaped = className.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const ruleRe = /([^{}@]+)\{([^{}]*)\}/g;
  const selectorTokenRe = new RegExp(`\\.${escaped}(?![\\w-])`);
  const matches = [];

  let m;
  while ((m = ruleRe.exec(cleaned)) !== null) {
    const selectorList = m[1];
    const body = m[2];
    if (selectorTokenRe.test(selectorList)) {
      matches.push({ selector: selectorList.trim(), body: body.trim() });
    }
  }
  return matches;
}

/**
 * Validate hero-animate CSS invariants against either source or built CSS.
 */
function assertHeroAnimateCss(css, label) {
  const keyframesBlocks = extractAtRuleBlocks(css, /@keyframes\s+heroFadeUp\s*\{/gi);
  assert.ok(
    keyframesBlocks.length > 0,
    `${label}: expected @keyframes heroFadeUp to be defined`
  );

  for (const kfBody of keyframesBlocks) {
    // Reject opacity: 0 or any fractional opacity < 1 (e.g. 0, 0.0, .5, 0.5)
    const opacityMatches = [...kfBody.matchAll(/opacity\s*:\s*([0-9]*\.?[0-9]+)/gi)];
    for (const opMatch of opacityMatches) {
      const value = Number.parseFloat(opMatch[1]);
      assert.equal(
        value,
        1,
        `${label}: @keyframes heroFadeUp must never hide elements with opacity < 1 (found opacity: ${opMatch[1]})`
      );
    }

    assert.match(
      kfBody,
      /transform\s*:\s*translateY\(/i,
      `${label}: @keyframes heroFadeUp should animate transform: translateY(...)`
    );
  }

  // .hero-animate must never set opacity < 1
  const heroAnimateRules = extractClassDeclarations(css, 'hero-animate');
  assert.ok(
    heroAnimateRules.length > 0,
    `${label}: expected .hero-animate rule to be defined`
  );
  for (const rule of heroAnimateRules) {
    const opacityMatches = [...rule.body.matchAll(/opacity\s*:\s*([0-9]*\.?[0-9]+)/gi)];
    for (const opMatch of opacityMatches) {
      const value = Number.parseFloat(opMatch[1]);
      assert.equal(
        value,
        1,
        `${label}: .hero-animate must keep opacity: 1 (found opacity: ${opMatch[1]})`
      );
    }
  }

  // .hero-animate-delay-1 through .hero-animate-delay-4 must exist and have 0 delay
  for (const n of [1, 2, 3, 4]) {
    const cls = `hero-animate-delay-${n}`;
    const rules = extractClassDeclarations(css, cls);
    assert.ok(
      rules.length > 0,
      `${label}: expected .${cls} class to be preserved for template compatibility`
    );
    for (const rule of rules) {
      const delayMatches = [...rule.body.matchAll(/animation-delay\s*:\s*([+-]?[0-9]*\.?[0-9]+)\s*(m?s)?/gi)];
      assert.ok(
        delayMatches.length > 0,
        `${label}: expected .${cls} to declare animation-delay`
      );
      for (const delayMatch of delayMatches) {
        const numericDelay = Number.parseFloat(delayMatch[1]);
        assert.equal(
          numericDelay,
          0,
          `${label}: .${cls} must have 0s animation-delay (found ${delayMatch[0]})`
        );
      }
    }
  }

  // @media (prefers-reduced-motion: reduce) must disable .hero-animate animations
  const reducedMotionBlocks = extractAtRuleBlocks(
    css,
    /@media\s*\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)\s*\{/gi
  );
  assert.ok(
    reducedMotionBlocks.length > 0,
    `${label}: expected @media (prefers-reduced-motion: reduce) block`
  );

  const hasHeroReducedMotion = reducedMotionBlocks.some((block) => {
    const rules = extractClassDeclarations(block, 'hero-animate');
    return rules.some((rule) => /animation\s*:\s*none\b/i.test(rule.body));
  });
  assert.ok(
    hasHeroReducedMotion,
    `${label}: expected .hero-animate { animation: none } inside @media (prefers-reduced-motion: reduce)`
  );
}

test('src/styles/globals.css keeps heroFadeUp at full opacity with 0s delays and reduced-motion support', () => {
  const css = fs.readFileSync(globalsCssPath, 'utf8');
  assertHeroAnimateCss(css, 'src/styles/globals.css');
});

test('built CSS in dist/_astro/*.css keeps heroFadeUp at full opacity with 0s delays and reduced-motion support', (t) => {
  if (!fs.existsSync(distAstroDir)) {
    t.skip('dist/_astro directory not found; run `pnpm build` to verify compiled CSS');
    return;
  }

  const cssFiles = fs
    .readdirSync(distAstroDir)
    .filter((file) => file.endsWith('.css'))
    .map((file) => path.join(distAstroDir, file));

  assert.ok(cssFiles.length > 0, 'Expected at least one compiled CSS file in dist/_astro/');

  const heroCssFiles = cssFiles.filter((file) =>
    fs.readFileSync(file, 'utf8').includes('heroFadeUp')
  );
  assert.ok(
    heroCssFiles.length > 0,
    'Expected compiled CSS in dist/_astro/ to include @keyframes heroFadeUp'
  );

  for (const file of heroCssFiles) {
    const builtCss = fs.readFileSync(file, 'utf8');
    assertHeroAnimateCss(builtCss, path.relative(rootDir, file));
  }
});

test('regression check rejects opacity: 0 and positive animation-delay on .hero-animate', () => {
  const badOpacityCss = `
    @keyframes heroFadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
    .hero-animate { animation: heroFadeUp 0.35s ease both; }
    .hero-animate-delay-1 { animation-delay: 0s; }
    .hero-animate-delay-2 { animation-delay: 0s; }
    .hero-animate-delay-3 { animation-delay: 0s; }
    .hero-animate-delay-4 { animation-delay: 0s; }
    @media (prefers-reduced-motion: reduce) { .hero-animate { animation: none; } }
  `;
  assert.throws(() => assertHeroAnimateCss(badOpacityCss, 'badOpacityCss'), /opacity < 1/);

  const badDelayCss = `
    @keyframes heroFadeUp { from { opacity: 1; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
    .hero-animate { animation: heroFadeUp 0.35s ease both; }
    .hero-animate-delay-1 { animation-delay: 0.15s; }
    .hero-animate-delay-2 { animation-delay: 0s; }
    .hero-animate-delay-3 { animation-delay: 0s; }
    .hero-animate-delay-4 { animation-delay: 0s; }
    @media (prefers-reduced-motion: reduce) { .hero-animate { animation: none; } }
  `;
  assert.throws(() => assertHeroAnimateCss(badDelayCss, 'badDelayCss'), /0s animation-delay/);
});
