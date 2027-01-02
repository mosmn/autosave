import type { Language } from './i18n';

/**
 * Returns the Saudi Arabia Tabby storefront URL matching the page language.
 */
export function getTabbyUrl(lang: Language): string {
  return lang === 'ar' ? 'https://tabby.ai/ar-SA' : 'https://tabby.ai/en-SA';
}

/**
 * Returns the Saudi Arabia Tamara storefront URL matching the page language.
 */
export function getTamaraUrl(lang: Language): string {
  return lang === 'ar' ? 'https://tamara.co/ar-sa' : 'https://tamara.co/en-sa';
}
