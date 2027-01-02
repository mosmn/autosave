import { WHATSAPP_DISPLAY_NUMBER, WHATSAPP_NUMBER } from './whatsapp';

export const BUSINESS_INFO = {
  telephone: `+${WHATSAPP_NUMBER}`,
  displayPhone: WHATSAPP_DISPLAY_NUMBER,
  telHref: `tel:+${WHATSAPP_NUMBER}`,
  address: {
    ar: {
      streetAddress: 'حي الصناعية القديمة',
      addressLocality: 'الرياض',
      addressRegion: 'الرياض',
      shortAddress: 'حي الصناعية القديمة، الرياض',
      fullAddress: 'حي الصناعية القديمة، الرياض، المملكة العربية السعودية',
    },
    en: {
      streetAddress: 'Old Industrial District',
      addressLocality: 'Riyadh',
      addressRegion: 'Riyadh',
      shortAddress: 'Old Industrial District, Riyadh',
      fullAddress: 'Old Industrial District, Riyadh, Saudi Arabia',
    },
    countryCode: 'SA',
  },
  geo: {
    latitude: 24.7136,
    longitude: 46.6753,
  },
  mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=24.7136,46.6753',
  hours: {
    schemaOpeningHours: 'Sa-Th 08:00-20:00',
    specification: [
      {
        dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'] as const,
        opens: '08:00',
        closes: '20:00',
      },
    ],
    ar: {
      display: 'السبت - الخميس: 8:00 ص - 8:00 م',
      note: 'الجمعة: مغلق (دعم طارئ متاح عبر واتساب)',
    },
    en: {
      display: 'Sat - Thu: 8:00 AM - 8:00 PM',
      note: 'Fri: Closed (Emergency support available via WhatsApp)',
    },
  },
} as const;
