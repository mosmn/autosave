import type { Language } from './i18n';

export const WHATSAPP_NUMBER = '966537133080';
export const WHATSAPP_DISPLAY_NUMBER = '+966 53 713 3080';

/** Formal Arabic greeting prepended to every WhatsApp message on Arabic pages. */
export const ARABIC_GREETING = 'السلام عليكم ورحمه الله وبركاته';

/**
 * Prepends the Arabic greeting to a message.
 * - If the message already starts with "السلام عليكم", the short form is
 *   upgraded to the full greeting (السلام عليكم ورحمه الله وبركاته).
 * - If the message is empty, only the greeting is returned.
 */
export function prependArabicGreeting(message?: string): string {
  if (!message) {
    return ARABIC_GREETING;
  }
  var shortGreeting = /^السلام عليكم/;
  if (shortGreeting.test(message)) {
    return message.replace(shortGreeting, ARABIC_GREETING);
  }
  return ARABIC_GREETING + '\n' + message;
}

const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export function getWhatsAppComposeUrl(message?: string): string {
  if (!message) {
    return WHATSAPP_BASE_URL;
  }
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export function getContactInquiryMessage(lang: Language): string {
  return lang === 'ar'
    ? 'مرحباً فريق أوتو سيف، لدي استفسار وأرغب بالتواصل عبر واتساب.'
    : 'Hello Auto Save team, I have an inquiry and would like to connect via WhatsApp.';
}

export function getDropOffMessage(lang: Language): string {
  return lang === 'ar'
    ? 'مرحباً فريق أوتو سيف، أرغب في حجز خدمة التسليم للورشة لسيارتي. الرجاء تزويدي بالخطوات المتاحة.'
    : 'Hello Auto Save team, I would like to book the Drop-Off service for my car. Please share the available steps and the earliest suitable appointment.';
}

export function getPickupReturnMessage(lang: Language): string {
  return lang === 'ar'
    ? 'مرحباً فريق أوتو سيف، أرغب في طلب خدمة الاستلام والإرجاع لسيارتي. الرجاء تزويدي بالخطوات المتاحة وأقرب موعد مناسب.'
    : 'Hello Auto Save team, I would like to request Pickup & Return service for my car. Please share the available steps and the earliest suitable appointment.';
}

export function getGeneralContactWhatsAppUrl(lang: Language): string {
  return getWhatsAppComposeUrl(getContactInquiryMessage(lang));
}

export function getDropOffWhatsAppUrl(lang: Language): string {
  return getWhatsAppComposeUrl(getDropOffMessage(lang));
}

export function getPickupReturnWhatsAppUrl(lang: Language): string {
  return getWhatsAppComposeUrl(getPickupReturnMessage(lang));
}

export interface FuelCalculatorWhatsAppContext {
  engineLabel: string;
  fuelLabel: string;
  dailyKm: number;
  monthlyCostSAR: number;
}

export function getFuelCalculatorMessage(
  lang: Language,
  context: FuelCalculatorWhatsAppContext,
): string {
  if (lang === 'ar') {
    return prependArabicGreeting(
      `أستخدم حاسبة استهلاك وقود مكيف السيارة في أوتو سيف وهذه بيانات سيارتي:\n` +
        `- حجم المحرك: ${context.engineLabel}\n` +
        `- نوع الوقود: ${context.fuelLabel}\n` +
        `- المسافة اليومية: ${context.dailyKm} كم/يوم\n` +
        `- التكلفة الشهرية التقديرية للمكيف: ${context.monthlyCostSAR} ريال\n` +
        `أرغب بحجز موعد فحص كفاءة كمبروسر المكيف بالرياض.`,
    );
  }
  return (
    `Hello Auto Save team, I used the AC fuel cost calculator with these details:\n` +
    `- Engine: ${context.engineLabel}\n` +
    `- Fuel Grade: ${context.fuelLabel}\n` +
    `- Daily Distance: ${context.dailyKm} km/day\n` +
    `- Est. Monthly AC Cost: ${context.monthlyCostSAR} SAR\n` +
    `I would like to book an AC compressor efficiency inspection in Riyadh.`
  );
}

export function getFuelCalculatorWhatsAppUrl(
  lang: Language,
  context: FuelCalculatorWhatsAppContext,
): string {
  return getWhatsAppComposeUrl(getFuelCalculatorMessage(lang, context));
}

export function sanitizeObdQuery(rawQuery?: string): string {
  if (!rawQuery) {
    return '';
  }
  return rawQuery.replace(/\s+/g, ' ').trim().slice(0, 60);
}

export function getObdEmptyStateMessage(lang: Language, rawQuery?: string): string {
  const query = sanitizeObdQuery(rawQuery);
  if (lang === 'ar') {
    if (query) {
      return prependArabicGreeting(
        `فحصت سيارتي وظهر لي كود العطل (${query}) وهو غير موجود في القائمة. أرغب بمساعدة فني أوتو سيف لتفسير الكود وحجز فحص المكيف بالرياض.`,
      );
    }
    return prependArabicGreeting(
      'فحصت سيارتي وظهر لي كود عطل غير موجود في القائمة. أرغب بمساعدة فني أوتو سيف لتفسير الكود وحجز فحص المكيف بالرياض.',
    );
  }
  if (query) {
    return `Hello Auto Save team, my car scanned fault code (${query}) which is not listed in your database. Could a technician help interpret it and book an AC inspection in Riyadh?`;
  }
  return 'Hello Auto Save team, my car scanned an unlisted AC fault code. Could a technician help interpret it and book an AC inspection in Riyadh?';
}

export function getObdEmptyStateWhatsAppUrl(lang: Language, rawQuery?: string): string {
  return getWhatsAppComposeUrl(getObdEmptyStateMessage(lang, rawQuery));
}

export function getObdCodeInquiryUrl(
  lang: Language,
  code: string,
  title: string,
): string {
  const message =
    lang === 'ar'
      ? prependArabicGreeting(
          `قمت بفحص سيارتي وظهر لي كود العطل [${code}] (${title}). أود حجز موعد لفحص وتصليح مكيف السيارة في فرعكم بالرياض.`,
        )
      : `Hello, my car scanned trouble code [${code}] (${title}). I would like to book an AC inspection and repair appointment at your Riyadh branch.`;
  return getWhatsAppComposeUrl(message);
}

export function getDiagnosticFallbackMessage(
  lang: Language,
  symptomTitle?: string,
): string {
  const symptom = symptomTitle?.trim();
  if (lang === 'ar') {
    if (symptom) {
      return prependArabicGreeting(
        `أستخدم أداة التشخيص الذكي لمكيف السيارة في أوتو سيف وأواجه العرض التالي: (${symptom}). أرغب بالتواصل المباشر مع فني للمساعدة وحجز فحص بالرياض.`,
      );
    }
    return prependArabicGreeting(
      'أستخدم أداة التشخيص الذكي لمكيف السيارة في أوتو سيف وأرغب بالتواصل المباشر مع فني للمساعدة وحجز فحص بالرياض.',
    );
  }
  if (symptom) {
    return `Hello Auto Save team, I am using the AC Diagnostic Wizard and experiencing this symptom: (${symptom}). I would like direct help from a technician to book an inspection in Riyadh.`;
  }
  return 'Hello Auto Save team, I am using the AC Diagnostic Wizard and would like direct help from a technician to book an inspection in Riyadh.';
}

export function getDiagnosticFallbackWhatsAppUrl(
  lang: Language,
  symptomTitle?: string,
): string {
  return getWhatsAppComposeUrl(getDiagnosticFallbackMessage(lang, symptomTitle));
}