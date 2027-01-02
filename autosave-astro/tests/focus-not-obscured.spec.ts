import { expect, test, type Page } from '@playwright/test';

const ROUTES = [
  '/',
  '/en/',
  '/pricing/',
  '/contact/',
  '/tools/fuel-cost-calculator/',
  '/tools/obd2/',
  '/blog/',
] as const;

const VIEWPORTS = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
] as const;

interface ObscurationEvent {
  direction: 'Tab' | 'Shift+Tab';
  step: number;
  tag: string;
  id: string;
  text: string;
  elRect: { top: number; bottom: number; left: number; right: number; height: number; width: number };
  headerBottom: number;
  coveredHeight: number;
  visibleHeight: number;
  severity: 'full' | 'partial';
}

async function inspectFocusedElement(
  page: Page,
  direction: 'Tab' | 'Shift+Tab',
  step: number,
): Promise<{ inHeader: boolean; isBody: boolean; event: ObscurationEvent | null }> {
  return page.evaluate(
    ({ dir, idx }) => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body || el === document.documentElement) {
        return { inHeader: false, isBody: true, event: null };
      }

      const header = document.querySelector('header[data-site-header]');
      if (!header) {
        return { inHeader: false, isBody: false, event: null };
      }

      if (header.contains(el)) {
        return { inHeader: true, isBody: false, event: null };
      }

      const elRect = el.getBoundingClientRect();
      if (elRect.width <= 0 || elRect.height <= 0) {
        return { inHeader: false, isBody: false, event: null };
      }

      const headerRect = header.getBoundingClientRect();
      const overlapX = Math.max(
        0,
        Math.min(elRect.right, headerRect.right) - Math.max(elRect.left, headerRect.left),
      );
      if (overlapX <= 0) {
        return { inHeader: false, isBody: false, event: null };
      }

      const visibleTop = Math.max(0, elRect.top);
      const visibleBottom = Math.min(window.innerHeight, elRect.bottom);
      const visibleHeight = Math.max(0, visibleBottom - visibleTop);
      if (visibleHeight <= 0) {
        return { inHeader: false, isBody: false, event: null };
      }

      const coveredHeight = Math.max(
        0,
        Math.min(visibleBottom, headerRect.bottom) - Math.max(visibleTop, headerRect.top),
      );

      if (coveredHeight <= 1) {
        return { inHeader: false, isBody: false, event: null };
      }

      const severity: 'full' | 'partial' = coveredHeight >= visibleHeight - 1 ? 'full' : 'partial';

      return {
        inHeader: false,
        isBody: false,
        event: {
          direction: dir,
          step: idx,
          tag: el.tagName.toLowerCase(),
          id: el.id || '',
          text: (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 60),
          elRect: {
            top: Math.round(elRect.top),
            bottom: Math.round(elRect.bottom),
            left: Math.round(elRect.left),
            right: Math.round(elRect.right),
            height: Math.round(elRect.height),
            width: Math.round(elRect.width),
          },
          headerBottom: Math.round(headerRect.bottom),
          coveredHeight: Math.round(coveredHeight),
          visibleHeight: Math.round(visibleHeight),
          severity,
        },
      };
    },
    { dir: direction, idx: step },
  );
}

async function focusLastMainOrFooterInteractive(page: Page): Promise<boolean> {
  return page.evaluate(() => {
    const header = document.querySelector('header[data-site-header]');
    const selector = [
      'a[href]',
      'button:not([disabled])',
      'input:not([disabled]):not([type="hidden"])',
      'select:not([disabled])',
      'textarea:not([disabled])',
      'summary',
      '[tabindex]:not([tabindex="-1"])',
    ].join(', ');

    const candidates = Array.from(document.querySelectorAll<HTMLElement>(selector)).filter((el) => {
      if (header && header.contains(el)) return false;
      const style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') return false;
      const rect = el.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    });

    const last = candidates[candidates.length - 1];
    if (!last) return false;
    last.scrollIntoView({ block: 'end' });
    last.focus();
    return document.activeElement === last;
  });
}

test.describe('WCAG 2.2 SC 2.4.11 Focus Not Obscured (Minimum)', () => {
  for (const viewport of VIEWPORTS) {
    test.describe(`${viewport.name} (${viewport.width}x${viewport.height})`, () => {
      test.use({ viewport: { width: viewport.width, height: viewport.height } });

      for (const route of ROUTES) {
        test(`no focused element is obscured by sticky header on ${route}`, async ({ page }) => {
          // Block third-party analytics/fonts so headless tests stay fast and deterministic
          await page.route(
            /^https:\/\/(www\.googletagmanager\.com|www\.google-analytics\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//,
            (req) => req.abort(),
          );

          await page.goto(route, { waitUntil: 'domcontentloaded' });
          const header = page.locator('header[data-site-header]');
          await expect(header).toBeVisible();

          // 1. Verify CSS scroll-padding tokens resolve to WCAG-safe offsets
          const metrics = await page.evaluate(() => {
            const htmlStyle = window.getComputedStyle(document.documentElement);
            const headerEl = document.querySelector('header[data-site-header]');
            return {
              scrollPaddingTop: parseFloat(htmlStyle.scrollPaddingTop) || 0,
              scrollPaddingBottom: parseFloat(htmlStyle.scrollPaddingBottom) || 0,
              headerHeight: headerEl ? headerEl.getBoundingClientRect().height : 0,
            };
          });

          expect(metrics.scrollPaddingTop, 'html scroll-padding-top must be >= 98px').toBeGreaterThanOrEqual(98);
          expect(metrics.scrollPaddingBottom, 'html scroll-padding-bottom must be >= 104px').toBeGreaterThanOrEqual(104);
          expect(
            metrics.scrollPaddingTop,
            'html scroll-padding-top must exceed rendered sticky header height',
          ).toBeGreaterThan(metrics.headerHeight);

          const fullObscurations: ObscurationEvent[] = [];

          // 2. Downward Tab traversal across the page
          await page.evaluate(() => window.scrollTo(0, 0));
          let sawNonHeader = false;
          const maxSteps = 200;

          for (let step = 1; step <= maxSteps; step++) {
            await page.keyboard.press('Tab');
            const result = await inspectFocusedElement(page, 'Tab', step);
            if (result.event && result.event.severity === 'full') {
              fullObscurations.push(result.event);
            }
            if (!result.inHeader && !result.isBody) {
              sawNonHeader = true;
            } else if (sawNonHeader && (result.inHeader || result.isBody)) {
              // Wrapped back to top/header after traversing the page
              break;
            }
          }

          // 3. Upward Shift+Tab traversal from the bottom of the page back up to the header
          const focusedBottom = await focusLastMainOrFooterInteractive(page);
          expect(focusedBottom, `Expected at least one focusable element outside header on ${route}`).toBe(true);

          for (let step = 1; step <= maxSteps; step++) {
            await page.keyboard.press('Shift+Tab');
            const result = await inspectFocusedElement(page, 'Shift+Tab', step);
            if (result.event && result.event.severity === 'full') {
              fullObscurations.push(result.event);
            }
            if (result.inHeader || result.isBody) {
              // Reached the sticky header at the top of the page
              break;
            }
          }

          expect(
            fullObscurations,
            `Expected 0 fully obscured focus events under header[data-site-header] on ${route} (${viewport.name})`,
          ).toEqual([]);
        });
      }
    });
  }
});
