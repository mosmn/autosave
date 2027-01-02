import { ARABIC_GREETING } from './whatsapp';

const STORAGE_INTENT_KEY = 'autosave_chat_intent';
const STORAGE_HISTORY_KEY = 'autosave_chat_history';
const DEFAULT_WHATSAPP_FALLBACK = 'https://wa.me/966537133080';

type ChatIntentType = 'floating_button' | 'whatsapp_redirect';

interface ChatIntentRecord {
  intent: ChatIntentType;
  message: string;
  pageUrl: string;
  pageTitle: string;
  timestamp: string;
}

interface SiteUiWindow extends Window {
  __autosaveSiteUiBound?: boolean;
}

let scrollObserver: IntersectionObserver | null = null;

function isArabicPage(): boolean {
  return document.documentElement.lang === 'ar';
}

function observeAnimatedElements(): void {
  const elements = document.querySelectorAll<HTMLElement>('[data-animate]:not(.is-visible)');
  if (elements.length === 0) return;

  if (typeof IntersectionObserver === 'undefined') {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  if (!scrollObserver) {
    scrollObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            scrollObserver?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
  }

  elements.forEach((el) => scrollObserver?.observe(el));
}

function saveChatIntent(intent: ChatIntentType, message: string): void {
  try {
    const data: ChatIntentRecord = {
      intent,
      message: message || '',
      pageUrl: window.location.href,
      pageTitle: document.title,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_INTENT_KEY, JSON.stringify(data));
    const parsed = JSON.parse(localStorage.getItem(STORAGE_HISTORY_KEY) || '[]');
    const history: ChatIntentRecord[] = Array.isArray(parsed) ? parsed : [];
    history.push(data);
    const trimmed = history.length > 50 ? history.slice(-50) : history;
    localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(trimmed));
  } catch {
    // Ignore storage errors (e.g., private browsing or quota exceeded).
  }
}

function isWhatsAppLink(anchor: Element): boolean {
  const href = (anchor.getAttribute('href') || '').toLowerCase();
  return (
    href.includes('wa.me') ||
    href.includes('whatsapp.com') ||
    href.includes('api.whatsapp')
  );
}

function buildWhatsAppUrlWithGreeting(href: string): string {
  try {
    const url = new URL(href, window.location.origin);
    const phone = url.pathname.replace(/^\//, '');
    return `https://wa.me/${phone}?text=${encodeURIComponent(ARABIC_GREETING)}`;
  } catch {
    return href;
  }
}

function handleDocumentClick(event: MouseEvent): void {
  const target = event.target;
  const targetElement =
    target instanceof Element
      ? target
      : target instanceof Node
        ? target.parentElement
        : null;

  const matched = targetElement?.closest('#whatsapp-float-btn, a[href]');
  if (!matched) return;

  const isAr = isArabicPage();

  if (matched.id === 'whatsapp-float-btn') {
    event.preventDefault();
    event.stopPropagation();

    if (isAr) {
      saveChatIntent('floating_button', ARABIC_GREETING);
      const arabicUrl =
        matched.getAttribute('data-whatsapp-ar') ||
        matched.getAttribute('data-whatsapp-fallback') ||
        DEFAULT_WHATSAPP_FALLBACK;
      window.open(arabicUrl, '_blank', 'noopener,noreferrer');
    } else {
      const fallbackUrl =
        matched.getAttribute('data-whatsapp-fallback') || DEFAULT_WHATSAPP_FALLBACK;
      window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
    }
    return;
  }

  if (isAr && matched.tagName === 'A' && isWhatsAppLink(matched)) {
    event.preventDefault();
    event.stopPropagation();

    const originalHref = matched.getAttribute('href') || '';
    saveChatIntent('whatsapp_redirect', ARABIC_GREETING);
    const nextUrl = buildWhatsAppUrlWithGreeting(originalHref);
    window.open(nextUrl, '_blank', 'noopener,noreferrer');
  }
}

export function initSiteUi(): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observeAnimatedElements, { once: true });
  } else {
    observeAnimatedElements();
  }

  const win = window as SiteUiWindow;
  if (win.__autosaveSiteUiBound) return;
  win.__autosaveSiteUiBound = true;

  document.addEventListener('astro:page-load', observeAnimatedElements);
  document.addEventListener('click', handleDocumentClick);
}
