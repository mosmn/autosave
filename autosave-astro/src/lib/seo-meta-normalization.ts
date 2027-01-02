import type { Language } from './i18n';

interface NormalizeSeoMetaInput {
  title: string;
  description: string;
  lang: Language;
  keywords?: string[];
}

interface NormalizeSeoMetaOutput {
  title: string;
  description: string;
}

const TITLE_MAX_LENGTH = 68;
const DESC_MAX_LENGTH = 155;

const BRAND_AR = 'اوتو سيف';
const BRAND_EN = 'Auto Save';

function cleanWhitespace(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

function trimToWordBoundary(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;

  const preview = text.slice(0, maxLength + 1);
  const lastSpace = preview.lastIndexOf(' ');

  if (lastSpace >= Math.floor(maxLength * 0.55)) {
    return preview.slice(0, lastSpace).trim();
  }

  return text.slice(0, maxLength).trim();
}

function stripDanglingConnector(text: string, lang: Language): string {
  let normalized = text.trim();

  const danglingEn =
    /\b(and|or|to|for|with|the|a|an|of|in|on|at|from|by|is|are|was|were|be|been|being|that|this|these|those|which|who|when|while|whether|into|about|before|after|under|over|without|your|our)$/i;
  const danglingAr =
    /(?:^|\s)(و|أو|في|من|على|إلى|عن|مع|قبل|بعد|حتى|ثم|بين|الذي|التي|هذا|هذه|ذلك|بسبب|أثناء|خلال|ضد|نحو)$/;

  let previous = '';
  while (normalized !== previous) {
    previous = normalized;
    normalized = normalized
      .replace(/[\s|:;،,-]+$/, '')
      .replace(lang === 'ar' ? danglingAr : danglingEn, '')
      .replace(/[\s|:;،,-]+$/, '')
      .trim();
  }

  return normalized;
}

function ensureTerminalPunctuation(text: string, maxLength = Number.POSITIVE_INFINITY): string {
  const normalized = text.trim().replace(/[\s,;:-]+$/, '');
  if (!normalized) return normalized;
  if (/[.!?؟]$/.test(normalized)) return normalized;
  if (normalized.length + 1 > maxLength) return normalized;
  return `${normalized}.`;
}

function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?؟])\s+/)
    .map((sentence) => cleanWhitespace(sentence))
    .filter(Boolean);
}

function fitDescriptionWithoutClipping(text: string): string {
  const normalized = cleanWhitespace(text);
  if (!normalized) return normalized;

  if (normalized.length <= DESC_MAX_LENGTH) {
    return ensureTerminalPunctuation(normalized, DESC_MAX_LENGTH);
  }

  const sentences = splitSentences(normalized);
  let composed = '';

  for (const sentence of sentences) {
    if (!composed) {
      if (sentence.length <= DESC_MAX_LENGTH) {
        composed = sentence;
      }
      continue;
    }

    const next = `${composed} ${sentence}`;
    if (next.length > DESC_MAX_LENGTH) break;
    composed = next;
  }

  if (composed) {
    return ensureTerminalPunctuation(composed, DESC_MAX_LENGTH);
  }

  // Never slice a single sentence mid-clause or leave dangling prepositions;
  // preserve the complete authored sentence so metadata lint can flag it for editorial rewrite.
  return ensureTerminalPunctuation(normalized);
}

function normalizeDescription(description: string, lang: Language): string {
  let normalized = cleanWhitespace(description);

  if (!normalized) {
    normalized =
      lang === 'ar'
        ? 'ورشة اوتو سيف لصيانة وإصلاح مكيفات السيارات في الرياض: فحص تسريب الفريون، شحن الفريون، وإصلاح الكمبروسر بضمان معتمد وقطع أصلية.'
        : 'Auto Save car AC repair in Riyadh: leak detection, freon recharge, and compressor replacement with certified technicians and clear pricing.';
  }

  if (normalized.length > DESC_MAX_LENGTH) {
    return fitDescriptionWithoutClipping(normalized);
  }

  return ensureTerminalPunctuation(normalized, DESC_MAX_LENGTH);
}

function normalizeBrandCasing(text: string, lang: Language): string {
  if (lang === 'en') {
    return text.replace(/\bAUTO\s+SAVE\b/g, BRAND_EN);
  }
  return text;
}

function hasCanonicalBrand(text: string, lang: Language): boolean {
  if (lang === 'ar') {
    return text.includes(BRAND_AR);
  }
  return /\bAuto Save\b/i.test(text);
}

function trimTitleMain(mainPart: string, maxMainLength: number, lang: Language): string {
  const trimmed = trimToWordBoundary(mainPart, maxMainLength);
  return stripDanglingConnector(trimmed, lang).replace(/[\s|:;،,-]+$/, '').trim();
}

function normalizeTitle(title: string, lang: Language): string {
  const canonicalBrand = lang === 'ar' ? BRAND_AR : BRAND_EN;
  const canonicalSuffix = ` | ${canonicalBrand}`;

  let normalized = normalizeBrandCasing(cleanWhitespace(title), lang);

  if (!normalized) {
    return lang === 'ar'
      ? `صيانة مكيف السيارة في الرياض${canonicalSuffix}`
      : `Car AC Repair in Riyadh${canonicalSuffix}`;
  }

  normalized = normalized.replace(/[\s|:;،,-]+$/, '').trim();

  if (hasCanonicalBrand(normalized, lang)) {
    if (normalized.length <= TITLE_MAX_LENGTH) {
      return normalized;
    }

    const pipeIndex = normalized.lastIndexOf(' | ');
    if (pipeIndex > 0) {
      const mainPart = normalized.slice(0, pipeIndex).trim();
      const suffixPart = normalized.slice(pipeIndex + 3).trim();

      if (hasCanonicalBrand(suffixPart, lang)) {
        const chosenSuffix =
          suffixPart.length <= 20 && TITLE_MAX_LENGTH - suffixPart.length - 3 >= 24
            ? ` | ${suffixPart}`
            : canonicalSuffix;
        const maxMainLength = TITLE_MAX_LENGTH - chosenSuffix.length;
        const trimmedMain = trimTitleMain(mainPart, maxMainLength, lang);
        if (trimmedMain) {
          return `${trimmedMain}${chosenSuffix}`;
        }
      }
    }

    const maxMainLength = TITLE_MAX_LENGTH - canonicalSuffix.length;
    const withoutBrand = normalized
      .replace(lang === 'ar' ? /\s*\|\s*اوتو سيف.*$/ : /\s*\|\s*Auto Save.*$/i, '')
      .trim();
    const trimmedMain = trimTitleMain(withoutBrand || normalized, maxMainLength, lang);
    return `${trimmedMain}${canonicalSuffix}`;
  }

  const withBrand = `${normalized}${canonicalSuffix}`;
  if (withBrand.length <= TITLE_MAX_LENGTH) {
    return withBrand;
  }

  const maxMainLength = TITLE_MAX_LENGTH - canonicalSuffix.length;
  const pipeIndex = normalized.indexOf(' | ');
  const primaryPart = pipeIndex > 0 ? normalized.slice(0, pipeIndex).trim() : normalized;
  const candidateBase = primaryPart.length >= 16 ? primaryPart : normalized;
  const trimmedMain = trimTitleMain(candidateBase, maxMainLength, lang);

  return `${trimmedMain}${canonicalSuffix}`;
}

export function normalizeSeoMeta(input: NormalizeSeoMetaInput): NormalizeSeoMetaOutput {
  return {
    title: normalizeTitle(input.title, input.lang),
    description: normalizeDescription(input.description, input.lang),
  };
}
