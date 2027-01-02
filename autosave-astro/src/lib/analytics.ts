/**
 * Unified client-side dataLayer (GTM) and GA4 conversion tracker.
 *
 * Captures WhatsApp CTA clicks in the document capture phase so tracking runs
 * before bubble-phase `e.stopPropagation()` handlers in `BaseLayout.astro`
 * (Arabic greeting interception) and `WhatsAppFloat.astro`.
 *
 * Privacy guardrail: never emit phone numbers, user-typed free text, or full
 * WhatsApp message strings in event payloads.
 */

export type AnalyticsLanguage = 'ar' | 'en';

export type ToolName =
  | 'ac_diagnostic'
  | 'freon_calculator'
  | 'repair_cost_calculator'
  | 'obd_code_lookup'
  | 'fuel_ac_calculator';

export interface WhatsAppClickParams {
  language: AnalyticsLanguage;
  page_path: string;
  cta_location: string;
  tool_name?: string;
  has_prefilled_message: boolean;
}

export interface ToolResultGeneratedParams {
  tool_name: ToolName;
  language: AnalyticsLanguage;
  page_path: string;
  result_category: string;
}

export interface ToolBookingClickParams {
  tool_name: ToolName;
  language: AnalyticsLanguage;
  page_path: string;
  result_category: string;
  cta_location: string;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown> | IArguments>;
    gtag?: (...args: unknown[]) => void;
    __autosaveWhatsAppTrackerBound?: boolean;
  }
}

const trackedWhatsAppClicks = new WeakSet<Event>();
const trackedToolBookingClicks = new WeakSet<Event>();

/**
 * Resolve page language as `'ar'` or `'en'`.
 */
export function resolveAnalyticsLanguage(explicitLang?: string | null): AnalyticsLanguage {
  if (explicitLang === 'en' || explicitLang === 'ar') {
    return explicitLang;
  }
  try {
    if (typeof document !== 'undefined' && document.documentElement?.lang === 'en') {
      return 'en';
    }
    if (typeof window !== 'undefined') {
      const path = window.location.pathname || '';
      if (path === '/en' || path.startsWith('/en/')) {
        return 'en';
      }
    }
  } catch {
    // Ignore environment access errors
  }
  return 'ar';
}

/**
 * Return pathname-only `page_path` (excluding query params and hash).
 */
export function getSafePagePath(): string {
  try {
    return typeof window !== 'undefined' && window.location?.pathname
      ? window.location.pathname
      : '/';
  } catch {
    return '/';
  }
}

/**
 * Remove `undefined` or empty optional string fields so GA4/GTM payloads stay clean.
 */
function sanitizeParams<T extends Record<string, unknown>>(params: T): Record<string, unknown> {
  const clean: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      clean[key] = value;
    }
  }
  return clean;
}

/**
 * Push a structured custom event to `window.dataLayer` and invoke `window.gtag`
 * with `transport_type: 'beacon'`. Fails silently if analytics scripts are blocked.
 */
export function emitAnalyticsEvent(
  eventName: string,
  params: Record<string, unknown>
): void {
  const payload = sanitizeParams(params);

  try {
    if (typeof window === 'undefined') return;
    window.dataLayer = window.dataLayer || [];
    if (typeof window.dataLayer.push === 'function') {
      window.dataLayer.push({
        event: eventName,
        ...payload,
      });
    }
  } catch {
    // Fail silently under strict privacy modes or blocked dataLayer
  }

  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', eventName, {
        ...payload,
        transport_type: 'beacon',
      });
    }
  } catch {
    // Fail silently if gtag is unavailable or throws
  }
}

/**
 * Check whether an href points to WhatsApp.
 */
export function isWhatsAppHref(href: string | null | undefined): boolean {
  if (!href) return false;
  const lower = href.trim().toLowerCase();
  return (
    lower.includes('wa.me') ||
    lower.includes('whatsapp.com') ||
    lower.includes('api.whatsapp')
  );
}

/**
 * Check whether a WhatsApp URL contains a non-empty `text` query parameter
 * without exposing the message text itself.
 */
export function hasPrefilledWhatsAppMessage(href: string | null | undefined): boolean {
  if (!href) return false;
  try {
    const origin =
      typeof window !== 'undefined' && window.location?.origin
        ? window.location.origin
        : 'https://autosaveks.com';
    const parsed = new URL(href, origin);
    const textParam = parsed.searchParams.get('text');
    return Boolean(textParam && textParam.trim().length > 0);
  } catch {
    return href.includes('text=');
  }
}

/**
 * Determine a non-PII `cta_location` for a WhatsApp CTA element.
 */
function resolveCtaLocation(el: Element): string {
  const explicit = el.getAttribute('data-wa-location')?.trim();
  if (explicit) return explicit;
  if (el.id === 'whatsapp-float-btn') return 'floating_button';
  if (el.closest('header')) return 'header';
  if (el.closest('footer')) return 'footer';
  return 'inline_link';
}

/**
 * Capture-phase click handler for all WhatsApp CTAs across the site.
 */
function handleDocumentClickCapture(event: Event): void {
  try {
    if (trackedWhatsAppClicks.has(event)) return;

    const rawTarget = event.target;
    const targetEl =
      rawTarget instanceof Element
        ? rawTarget
        : rawTarget instanceof Node
          ? rawTarget.parentElement
          : null;
    if (!targetEl) return;

    const floatBtn = targetEl.closest('#whatsapp-float-btn');
    if (floatBtn) {
      trackedWhatsAppClicks.add(event);
      const language = resolveAnalyticsLanguage();
      const targetUrl =
        floatBtn.getAttribute('data-whatsapp-url') ||
        (language === 'ar'
          ? floatBtn.getAttribute('data-whatsapp-ar') ||
            floatBtn.getAttribute('data-whatsapp-fallback')
          : floatBtn.getAttribute('data-whatsapp-fallback'));
      const toolName = floatBtn.getAttribute('data-wa-tool')?.trim() || undefined;

      const params: WhatsAppClickParams = {
        language,
        page_path: getSafePagePath(),
        cta_location: resolveCtaLocation(floatBtn),
        ...(toolName ? { tool_name: toolName } : {}),
        has_prefilled_message: hasPrefilledWhatsAppMessage(targetUrl),
      };

      emitAnalyticsEvent('whatsapp_click', { ...params });
      return;
    }

    const anchor = targetEl.closest('a[href]');
    if (!anchor) return;

    const href = anchor.getAttribute('href');
    if (!isWhatsAppHref(href)) return;

    trackedWhatsAppClicks.add(event);
    const language = resolveAnalyticsLanguage();
    const toolName = anchor.getAttribute('data-wa-tool')?.trim() || undefined;

    const params: WhatsAppClickParams = {
      language,
      page_path: getSafePagePath(),
      cta_location: resolveCtaLocation(anchor),
      ...(toolName ? { tool_name: toolName } : {}),
      has_prefilled_message: hasPrefilledWhatsAppMessage(href),
    };

    emitAnalyticsEvent('whatsapp_click', { ...params });
  } catch {
    // Never interfere with WhatsApp navigation
  }
}

/**
 * Register a single delegated capture-phase click listener on `document`.
 * Safe to invoke multiple times; only binds once per document lifecycle.
 */
export function initWhatsAppTracker(): void {
  try {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    if (window.__autosaveWhatsAppTrackerBound) return;
    window.__autosaveWhatsAppTrackerBound = true;
    document.addEventListener('click', handleDocumentClickCapture, { capture: true });
  } catch {
    // Fail silently
  }
}

/**
 * Emit `tool_result_generated` from an interactive tool widget using non-PII fields.
 */
export function trackToolResultGenerated(options: {
  toolName: ToolName;
  language?: string | null;
  resultCategory: string;
}): void {
  const params: ToolResultGeneratedParams = {
    tool_name: options.toolName,
    language: resolveAnalyticsLanguage(options.language),
    page_path: getSafePagePath(),
    result_category: options.resultCategory || 'unknown',
  };
  emitAnalyticsEvent('tool_result_generated', { ...params });
}

/**
 * Emit `tool_booking_click` from an interactive tool widget's WhatsApp CTA.
 * Deduplicated per DOM event so duplicate bindings cannot fire twice, and
 * intentionally separate from `whatsapp_click` (owned by the global capture listener).
 */
export function trackToolBookingClick(
  event: Event,
  options: {
    toolName: ToolName;
    language?: string | null;
    resultCategory: string;
    ctaLocation?: string;
  }
): void {
  try {
    if (trackedToolBookingClicks.has(event)) return;
    trackedToolBookingClicks.add(event);

    const params: ToolBookingClickParams = {
      tool_name: options.toolName,
      language: resolveAnalyticsLanguage(options.language),
      page_path: getSafePagePath(),
      result_category: options.resultCategory || 'unknown',
      cta_location: options.ctaLocation || 'tool_cta',
    };
    emitAnalyticsEvent('tool_booking_click', { ...params });
  } catch {
    // Fail silently
  }
}
