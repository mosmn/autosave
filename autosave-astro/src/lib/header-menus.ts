import { getLocalizedPath, type Language } from './i18n';
import {
  getGeneralContactWhatsAppUrl,
  WHATSAPP_DISPLAY_NUMBER,
  WHATSAPP_NUMBER,
} from './whatsapp';

export type DesktopMenuKey = 'services' | 'cars' | 'tools';

export type HeaderIconKey =
  | 'chevronDown'
  | 'chevronRight'
  | 'recharge'
  | 'compressor'
  | 'leak'
  | 'clean'
  | 'condenser'
  | 'overhaul'
  | 'tools'
  | 'car'
  | 'globe'
  | 'phone'
  | 'menuOpen'
  | 'menuClose';

export const HEADER_ICON_PATHS: Record<HeaderIconKey, readonly string[]> = {
  chevronDown: ['m19.5 8.25-7.5 7.5-7.5-7.5'],
  chevronRight: ['m8.25 4.5 7.5 7.5-7.5 7.5'],
  recharge: ['M12 3v18m9-9H3m15.364-6.364-12.728 12.728m12.728 0L5.636 5.636'],
  compressor: [
    'M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z',
  ],
  leak: ['m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z'],
  clean: [
    'M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z',
  ],
  condenser: [
    'M3.75 6A2.25 2.25 0 0 1 6 3.75h12A2.25 2.25 0 0 1 20.25 6v12A2.25 2.25 0 0 1 18 20.25H6A2.25 2.25 0 0 1 3.75 18V6ZM7.5 7.5v9M12 7.5v9M16.5 7.5v9',
  ],
  overhaul: [
    'M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.32l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.32 4.486c.047.58.024 1.193-.14 1.743',
  ],
  tools: [
    'M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z',
    'M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z',
  ],
  car: [
    'M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.25V3.75m0 3.75h-7.5',
  ],
  globe: [
    'M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418',
  ],
  phone: [
    'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z',
  ],
  menuOpen: ['M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5'],
  menuClose: ['M6 18 18 6M6 6l12 12'],
};

const WHATSAPP_ICON_PATH =
  'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z';

interface FeaturedServiceItem {
  slug: string;
  nameAr: string;
  nameEn: string;
  descAr: string;
  descEn: string;
  icon: Extract<HeaderIconKey, 'recharge' | 'compressor' | 'leak' | 'clean' | 'condenser' | 'overhaul'>;
}

const FEATURED_SERVICES: readonly FeaturedServiceItem[] = [
  {
    slug: 'ac-recharge',
    nameAr: 'تعبئة فريون مكيف السيارة',
    nameEn: 'Car AC Freon Recharge',
    descAr: 'تعبئة رقمية دقيقة لغاز R134a و R1234yf مع اختبار الضغط',
    descEn: 'Digital precision R134a & R1234yf recharge with pressure test',
    icon: 'recharge',
  },
  {
    slug: 'compressor-replacement',
    nameAr: 'تغيير كمبروسر المكيف',
    nameEn: 'Compressor Replacement',
    descAr: 'استبدال وضمان كمبروسرات أصلية لجميع فئات وموديلات السيارات',
    descEn: 'OEM compressor replacement and warranty for all makes',
    icon: 'compressor',
  },
  {
    slug: 'leak-detection',
    nameAr: 'كشف تهريب الفريون',
    nameEn: 'AC Leak Detection',
    descAr: 'فحص إلكتروني دقيق بالنيتروجين وأشعة UV لتحديد موقع التسريب',
    descEn: 'Pinpoint electronic nitrogen and UV dye leak diagnostic',
    icon: 'leak',
  },
  {
    slug: 'ac-cleaning',
    nameAr: 'تنظيف وتعقيم ثلاجة المكيف',
    nameEn: 'Evaporator Cleaning',
    descAr: 'إزالة الروائح الكريهة وتعقيم مجاري الهواء لبيئة صحية',
    descEn: 'Odor removal and deep antibacterial air duct sanitization',
    icon: 'clean',
  },
  {
    slug: 'condenser-repair',
    nameAr: 'إصلاح وتبديل رديتر المكيف',
    nameEn: 'Condenser Repair & Swap',
    descAr: 'استعادة كفاءة التبريد القصوى ومقاومة حرارة الصيف العالية',
    descEn: 'Restoring cooling efficiency against extreme summer heat',
    icon: 'condenser',
  },
  {
    slug: 'full-ac-overhaul',
    nameAr: 'توضيب وتجديد دورة المكيف',
    nameEn: 'Complete System Overhaul',
    descAr: 'تجديد شامل لشبكة التبريد وغسيل الدورة وتغيير البلف والمجفف',
    descEn: 'Full cooling system flush, expansion valve & receiver refresh',
    icon: 'overhaul',
  },
];

const RIYADH_NEIGHBORHOODS = [
  { slug: 'north', nameAr: 'شمال الرياض', nameEn: 'North Riyadh' },
  { slug: 'south', nameAr: 'جنوب الرياض', nameEn: 'South Riyadh' },
  { slug: 'east', nameAr: 'شرق الرياض', nameEn: 'East Riyadh' },
  { slug: 'west', nameAr: 'غرب الرياض', nameEn: 'West Riyadh' },
  { slug: 'al-naseem', nameAr: 'النسيم', nameEn: 'Al Naseem' },
  { slug: 'al-malaz', nameAr: 'الملز', nameEn: 'Al Malaz' },
] as const;

const FEATURED_BRANDS = [
  { slug: 'toyota', nameAr: 'تويوتا', nameEn: 'Toyota' },
  { slug: 'hyundai', nameAr: 'هيونداي', nameEn: 'Hyundai' },
  { slug: 'nissan', nameAr: 'نيسان', nameEn: 'Nissan' },
  { slug: 'ford', nameAr: 'فورد', nameEn: 'Ford' },
  { slug: 'lexus', nameAr: 'لكزس', nameEn: 'Lexus' },
  { slug: 'chevrolet', nameAr: 'شيفروليه', nameEn: 'Chevrolet' },
  { slug: 'gmc', nameAr: 'جمس', nameEn: 'GMC' },
  { slug: 'kia', nameAr: 'كيا', nameEn: 'Kia' },
  { slug: 'mercedes', nameAr: 'مرسيدس', nameEn: 'Mercedes-Benz' },
  { slug: 'bmw', nameAr: 'بي إم دبليو', nameEn: 'BMW' },
  { slug: 'changan', nameAr: 'شانجان', nameEn: 'Changan' },
  { slug: 'geely', nameAr: 'جيلي', nameEn: 'Geely' },
] as const;

interface ToolMenuItem {
  name: string;
  desc: string;
  href: string;
  badge: string;
}

interface HeaderMenuLocaleData {
  nav: readonly { name: string; href: string }[];
  servicesMenu: {
    trigger: string;
    featuredLabel: string;
    pricingLinkLabel: string;
    areasLabel: string;
    neighborhoodsHintLabel: string;
    riyadhLinkLabel: string;
    contactLinkLabel: string;
  };
  carsMenu: {
    trigger: string;
    title: string;
    description: string;
    freonSpecsLabel: string;
    quickLinksLabel: string;
    blogLinkLabel: string;
    viewAllBrandsLabel: string;
  };
  toolsMenu: {
    trigger: string;
    badge: string;
    title: string;
    description: string;
    viewAllToolsLabel: string;
    toolsHubLinkLabel: string;
    toolsHubSubtitle: string;
    openHubLabel: string;
    items: readonly ToolMenuItem[];
  };
  contactLabel: string;
  whatsappButton: string;
  whatsappAriaLabel: string;
  callButton: string;
  callAriaLabel: string;
  toggleLabel: string;
}

const HEADER_MENU_DATA: Record<Language, HeaderMenuLocaleData> = {
  ar: {
    nav: [
      { name: 'الأسعار', href: '/pricing' },
      { name: 'المدونة', href: '/blog' },
      { name: 'عن اوتو سيف', href: '/about' },
    ],
    servicesMenu: {
      trigger: 'خدماتنا',
      featuredLabel: 'خدمات المكيف الأساسية',
      pricingLinkLabel: 'قائمة الأسعار',
      areasLabel: 'أحياء ومناطق الرياض',
      neighborhoodsHintLabel: 'خدمة سريعة في الورشة وموقعك في جميع مناطق الرياض',
      riyadhLinkLabel: 'تغطية كافة أحياء الرياض',
      contactLinkLabel: 'طلب حجز وفحص',
    },
    carsMenu: {
      trigger: 'السيارات',
      title: 'صيانة المكيف حسب نوع السيارة',
      description:
        'تعرف على كميات الفريون والأعطال الشائعة والحلول المخصصة لمختلف فئات وموديلات السيارات.',
      freonSpecsLabel: 'جدول الفريون',
      quickLinksLabel: 'روابط مفيدة',
      blogLinkLabel: 'مقالات صيانة المكيف',
      viewAllBrandsLabel: 'تصفح جميع ماركات السيارات',
    },
    toolsMenu: {
      trigger: 'الأدوات المجانية',
      badge: 'مجاناً',
      title: 'أدوات وحاسبات المكيف التفاعلية',
      description: 'مجموعة أدوات رقمية مجانية متخصصة لملاك السيارات وفنيي التكييف في السعودية.',
      viewAllToolsLabel: 'تصفح جميع الأدوات',
      toolsHubLinkLabel: 'مركز الأدوات والحاسبات المجانية',
      toolsHubSubtitle: 'فحص، تشخيص، وحساب تكاليف بدون أي رسوم',
      openHubLabel: 'فتح المركز',
      items: [
        {
          name: 'جدول كمية الفريون والزيت',
          desc: 'كميات الفريون بالجرام ونوع زيت الكمبروسر لسيارتك',
          href: '/tools/freon-capacity',
          badge: 'الأكثر طلباً',
        },
        {
          name: 'التشخيص الذكي للأعطال',
          desc: 'فحص تفاعلي لتحديد سبب ضعف التبريد والأصوات المزعجة',
          href: '/tools/ac-diagnostic',
          badge: 'تشخيص ذكي',
        },
        {
          name: 'حاسبة التكلفة والتقسيط',
          desc: 'تقدير تكاليف الإصلاح مع تقسيط ميسر عبر تمارا وتابي',
          href: '/tools/repair-cost-calculator',
          badge: 'بدون فوائد',
        },
        {
          name: 'مترجم أكواد الأعطال OBD-II',
          desc: 'ترجمة وتفسير رموز وأكواد كمبيوتر المكيف والحساسات',
          href: '/tools/obd2',
          badge: 'رموز الأعطال',
        },
        {
          name: 'حاسبة استهلاك البنزين',
          desc: 'احسب تكلفة تشغيل المكيف بالريال وفق أسعار أرامكو',
          href: '/tools/fuel-cost-calculator',
          badge: 'توفير البنزين',
        },
      ],
    },
    contactLabel: 'تواصل معنا',
    whatsappButton: 'احجز عبر واتساب',
    whatsappAriaLabel: 'احجز أو استفسر مباشرة عبر واتساب',
    callButton: 'اتصل الآن',
    callAriaLabel: 'اتصل بورشة اوتو سيف على الرقم +966 53 713 3080',
    toggleLabel: 'English',
  },
  en: {
    nav: [
      { name: 'Pricing', href: '/pricing' },
      { name: 'Blog', href: '/blog' },
      { name: 'About', href: '/about' },
    ],
    servicesMenu: {
      trigger: 'Services',
      featuredLabel: 'Core AC Services',
      pricingLinkLabel: 'Transparent Pricing',
      areasLabel: 'Riyadh Service Areas',
      neighborhoodsHintLabel: 'Fast on-site & workshop service across Riyadh',
      riyadhLinkLabel: 'All Riyadh Areas',
      contactLinkLabel: 'Book Inspection',
    },
    carsMenu: {
      trigger: 'Cars',
      title: 'Car Makes & Models',
      description:
        'Find refrigerant capacities, common AC issues, and tailored repair solutions for your vehicle make.',
      freonSpecsLabel: 'Freon Specs',
      quickLinksLabel: 'Helpful Resources',
      blogLinkLabel: 'AC Maintenance Blog',
      viewAllBrandsLabel: 'Browse all car makes',
    },
    toolsMenu: {
      trigger: 'Tools',
      badge: 'Free',
      title: 'Interactive AC Calculators & Tools',
      description: 'Free digital tools to check freon specs, diagnose cooling issues, and estimate repairs.',
      viewAllToolsLabel: 'Explore All Tools',
      toolsHubLinkLabel: 'Free Automotive Tools Hub',
      toolsHubSubtitle: 'Inspect, diagnose, and calculate costs 100% free',
      openHubLabel: 'Open Hub',
      items: [
        {
          name: 'Freon Capacity Chart',
          desc: 'Exact refrigerant grams & oil specs by car make & model',
          href: '/tools/freon-capacity',
          badge: 'Popular',
        },
        {
          name: 'AC Diagnostic Wizard',
          desc: 'Interactive troubleshooter to pinpoint cooling faults',
          href: '/tools/ac-diagnostic',
          badge: 'Smart',
        },
        {
          name: 'Repair Cost Calculator',
          desc: 'Estimate AC parts & labor with Tabby & Tamara installments',
          href: '/tools/repair-cost-calculator',
          badge: '0% Interest',
        },
        {
          name: 'OBD-II Code Lookup',
          desc: 'Decode HVAC and climate control diagnostic codes',
          href: '/tools/obd2',
          badge: 'Codes',
        },
        {
          name: 'Fuel & AC Calculator',
          desc: 'Calculate fuel consumption impact and monthly cost in SAR',
          href: '/tools/fuel-cost-calculator',
          badge: 'Fuel',
        },
      ],
    },
    contactLabel: 'Contact Us',
    whatsappButton: 'Book on WhatsApp',
    whatsappAriaLabel: 'Book or inquire directly on WhatsApp',
    callButton: 'Call Now',
    callAriaLabel: 'Call Auto Save workshop at +966 53 713 3080',
    toggleLabel: 'العربية',
  },
};

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderIcon(icon: HeaderIconKey, className: string, strokeWidth: string): string {
  const paths = HEADER_ICON_PATHS[icon]
    .map((d) => `<path stroke-linecap="round" stroke-linejoin="round" d="${d}" />`)
    .join('');
  return `<svg class="${className}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="${strokeWidth}" aria-hidden="true">${paths}</svg>`;
}

function renderServicesDesktopPanel(lang: Language): string {
  const copy = HEADER_MENU_DATA[lang].servicesMenu;
  const pricingHref = getLocalizedPath('/pricing', lang);
  const riyadhHref = getLocalizedPath('/services/riyadh', lang);
  const contactHref = getLocalizedPath('/contact', lang);

  const serviceCards = FEATURED_SERVICES.map((service) => {
    const href = getLocalizedPath(`/services/${service.slug}`, lang);
    const name = lang === 'ar' ? service.nameAr : service.nameEn;
    const desc = lang === 'ar' ? service.descAr : service.descEn;
    return `<a href="${href}" class="group flex flex-col p-2.5 rounded-xl border border-transparent hover:border-primary/20 hover:bg-secondary/40 transition-all"><div class="flex items-center gap-2"><span class="size-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors shrink-0">${renderIcon(service.icon, 'size-4', '1.75')}</span><span class="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">${name}</span></div><p class="mt-1 text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">${desc}</p></a>`;
  }).join('');

  const neighborhoodChips = RIYADH_NEIGHBORHOODS.map((n) => {
    const name = lang === 'ar' ? n.nameAr : n.nameEn;
    return `<a href="${riyadhHref}" class="rounded-md border border-border/80 bg-card/80 px-2 py-1 text-[11px] font-medium text-foreground hover:border-primary/50 hover:text-primary hover:bg-card transition-all">${name}</a>`;
  }).join('');

  return `<div class="grid gap-6 md:grid-cols-[1.6fr_1fr]"><div><div class="flex items-center justify-between pb-3 border-b border-border/60"><span class="text-xs font-semibold uppercase tracking-wider text-primary">${copy.featuredLabel}</span><a href="${pricingHref}" class="text-xs font-medium text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"><span>${copy.pricingLinkLabel}</span><span aria-hidden="true">→</span></a></div><div class="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">${serviceCards}</div></div><aside class="rounded-xl border border-border/80 bg-secondary/35 p-4 flex flex-col justify-between"><div><span class="text-xs font-semibold uppercase tracking-wider text-primary">${copy.areasLabel}</span><p class="mt-1 text-xs text-muted-foreground leading-relaxed">${copy.neighborhoodsHintLabel}</p><div class="mt-3 flex flex-wrap gap-1.5">${neighborhoodChips}</div></div><div class="mt-4 pt-3 border-t border-border/60 space-y-2"><a href="${riyadhHref}" class="flex items-center justify-between text-xs font-semibold text-foreground hover:text-primary transition-colors"><span>${copy.riyadhLinkLabel}</span><span aria-hidden="true">→</span></a><a href="${contactHref}" class="flex items-center justify-between text-xs font-semibold text-primary hover:text-primary/80 transition-colors"><span>${copy.contactLinkLabel}</span><span aria-hidden="true">→</span></a></div></aside></div>`;
}

function renderCarsDesktopPanel(lang: Language): string {
  const copy = HEADER_MENU_DATA[lang].carsMenu;
  const freonHref = getLocalizedPath('/tools/freon-capacity', lang);
  const blogHref = getLocalizedPath('/blog', lang);
  const toolsHref = getLocalizedPath('/tools', lang);
  const chevronRightSvg = renderIcon(
    'chevronRight',
    'size-3.5 text-muted-foreground/50 group-hover:text-primary group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-all',
    '2'
  );

  const brandCards = FEATURED_BRANDS.map((brand) => {
    const href = getLocalizedPath(`/car-ac/${brand.slug}`, lang);
    const name = lang === 'ar' ? brand.nameAr : brand.nameEn;
    return `<a href="${href}" class="group flex items-center justify-between p-2.5 rounded-xl border border-border/60 bg-background/50 hover:border-primary/40 hover:bg-secondary/40 transition-all"><div class="flex items-center gap-2"><span class="size-6 rounded-md bg-secondary flex items-center justify-center text-[10px] font-bold text-muted-foreground group-hover:bg-primary group-hover:text-white transition-colors uppercase">${brand.slug.slice(0, 2)}</span><span class="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">${name}</span></div>${chevronRightSvg}</a>`;
  }).join('');

  return `<div class="flex items-center justify-between pb-3 border-b border-border/60"><div><h3 class="text-sm font-semibold text-foreground font-display">${copy.title}</h3><p class="text-xs text-muted-foreground mt-0.5">${copy.description}</p></div><a href="${freonHref}" class="text-xs font-medium text-primary hover:underline shrink-0 ms-3">${copy.freonSpecsLabel} →</a></div><div class="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">${brandCards}</div><div class="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground"><span>${copy.quickLinksLabel}</span><div class="flex items-center gap-4"><a href="${blogHref}" class="hover:text-primary transition-colors">${copy.blogLinkLabel}</a><a href="${toolsHref}" class="font-medium text-primary hover:underline">${copy.viewAllBrandsLabel} →</a></div></div>`;
}

function renderToolsDesktopPanel(lang: Language): string {
  const copy = HEADER_MENU_DATA[lang].toolsMenu;
  const toolsHref = getLocalizedPath('/tools', lang);

  const toolCards = copy.items
    .map((tool) => {
      const href = getLocalizedPath(tool.href, lang);
      return `<a href="${href}" class="group flex flex-col p-3 rounded-xl border border-border/60 bg-background/50 hover:border-primary/40 hover:bg-secondary/40 transition-all"><div class="flex items-center justify-between"><span class="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">${tool.name}</span><span class="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary border border-primary/20">${tool.badge}</span></div><p class="mt-1 text-[11px] text-muted-foreground leading-relaxed">${tool.desc}</p></a>`;
    })
    .join('');

  return `<div class="flex items-center justify-between pb-3 border-b border-border/60"><div><h3 class="text-sm font-semibold text-foreground font-display">${copy.title}</h3><p class="text-xs text-muted-foreground mt-0.5">${copy.description}</p></div><a href="${toolsHref}" class="text-xs font-semibold text-primary hover:underline shrink-0 ms-3">${copy.viewAllToolsLabel} →</a></div><div class="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">${toolCards}</div><div class="mt-4 rounded-xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-3 border border-primary/20 flex items-center justify-between"><div class="flex items-center gap-2.5"><span class="size-8 rounded-lg bg-primary text-white flex items-center justify-center shrink-0 shadow-sm">${renderIcon('tools', 'size-4', '2')}</span><div><p class="text-xs font-semibold text-foreground">${copy.toolsHubLinkLabel}</p><p class="text-[11px] text-muted-foreground">${copy.toolsHubSubtitle}</p></div></div><a href="${toolsHref}" class="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary/80 transition-colors"><span>${copy.openHubLabel}</span><span aria-hidden="true">→</span></a></div>`;
}

export function renderDesktopPanel(key: DesktopMenuKey, lang: Language): string {
  switch (key) {
    case 'services':
      return renderServicesDesktopPanel(lang);
    case 'cars':
      return renderCarsDesktopPanel(lang);
    case 'tools':
      return renderToolsDesktopPanel(lang);
  }
}

export function renderMobileMenu(lang: Language, toggleHref: string): string {
  const data = HEADER_MENU_DATA[lang];
  const riyadhHref = getLocalizedPath('/services/riyadh', lang);
  const pricingHref = getLocalizedPath('/pricing', lang);
  const freonHref = getLocalizedPath('/tools/freon-capacity', lang);
  const toolsHref = getLocalizedPath('/tools', lang);
  const contactHref = getLocalizedPath('/contact', lang);
  const whatsappHref = escapeAttr(getGeneralContactWhatsAppUrl(lang));
  const phoneHref = `tel:+${WHATSAPP_NUMBER}`;
  const safeToggleHref = escapeAttr(toggleHref);
  const whatsappIconSvg = `<svg class="size-4 shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="${WHATSAPP_ICON_PATH}" /></svg>`;

  const chevronDown = renderIcon(
    'chevronDown',
    'size-4 text-muted-foreground transition-transform duration-200 group-open:rotate-180',
    '2'
  );

  const mobileServiceLinks = FEATURED_SERVICES.map((service) => {
    const href = getLocalizedPath(`/services/${service.slug}`, lang);
    const name = lang === 'ar' ? service.nameAr : service.nameEn;
    return `<a href="${href}" class="flex items-center justify-between rounded-lg p-2.5 text-xs font-medium text-foreground hover:bg-card hover:text-primary transition-colors"><span>${name}</span><span class="text-muted-foreground/60 text-[10px]">→</span></a>`;
  }).join('');

  const mobileBrandLinks = FEATURED_BRANDS.map((brand) => {
    const href = getLocalizedPath(`/car-ac/${brand.slug}`, lang);
    const name = lang === 'ar' ? brand.nameAr : brand.nameEn;
    return `<a href="${href}" class="rounded-lg border border-border/60 bg-card/60 p-2 text-xs font-medium text-foreground hover:border-primary/40 hover:text-primary transition-colors text-center">${name}</a>`;
  }).join('');

  const mobileToolLinks = data.toolsMenu.items
    .map((tool) => {
      const href = getLocalizedPath(tool.href, lang);
      return `<a href="${href}" class="flex items-center justify-between rounded-lg p-2 text-xs font-medium text-foreground hover:bg-card hover:text-primary transition-colors"><span>${tool.name}</span><span class="rounded bg-primary/10 px-1.5 py-0.5 text-[9px] font-semibold text-primary">${tool.badge}</span></a>`;
    })
    .join('');

  const mobileDirectLinks = data.nav
    .map((item) => {
      const href = getLocalizedPath(item.href, lang);
      return `<a href="${href}" class="flex min-h-11 items-center rounded-xl px-4 text-sm font-medium text-muted-foreground hover:bg-secondary/60 hover:text-foreground transition-colors">${item.name}</a>`;
    })
    .join('');

  return `<div class="border-t border-border/80 bg-background/98 backdrop-blur-2xl"><nav class="container mx-auto flex max-h-[calc(100dvh-5rem)] flex-col gap-1.5 overflow-y-auto overscroll-y-contain px-4 py-5"><details class="group rounded-xl border border-border/80 bg-secondary/25 p-3" data-mobile-submenu><summary class="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-lg px-1 text-sm font-semibold text-foreground"><span class="flex items-center gap-2">${renderIcon('overhaul', 'size-4 text-primary', '2')}<span>${data.servicesMenu.trigger}</span></span>${chevronDown}</summary><div class="mobile-submenu-panel"><div class="mobile-submenu-panel-inner mt-2 border-t border-border/60 pt-3 space-y-2"><div class="grid gap-1.5">${mobileServiceLinks}</div><div class="pt-2 border-t border-border/40 flex items-center justify-between text-xs"><a href="${riyadhHref}" class="font-medium text-muted-foreground hover:text-primary transition-colors">${data.servicesMenu.riyadhLinkLabel}</a><a href="${pricingHref}" class="font-semibold text-primary hover:underline">${data.servicesMenu.pricingLinkLabel} →</a></div></div></div></details><details class="group rounded-xl border border-border/80 bg-secondary/25 p-3" data-mobile-submenu><summary class="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-lg px-1 text-sm font-semibold text-foreground"><span class="flex items-center gap-2">${renderIcon('car', 'size-4 text-primary', '2')}<span>${data.carsMenu.trigger}</span></span>${chevronDown}</summary><div class="mobile-submenu-panel"><div class="mobile-submenu-panel-inner mt-2 border-t border-border/60 pt-3 space-y-2"><div class="grid grid-cols-2 gap-1.5">${mobileBrandLinks}</div><div class="pt-2 border-t border-border/40 text-center"><a href="${freonHref}" class="text-xs font-semibold text-primary hover:underline">${data.carsMenu.viewAllBrandsLabel} →</a></div></div></div></details><details class="group rounded-xl border border-border/80 bg-secondary/25 p-3" data-mobile-submenu><summary class="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-lg px-1 text-sm font-semibold text-foreground"><span class="flex items-center gap-2">${renderIcon('tools', 'size-4 text-primary', '2')}<span>${data.toolsMenu.trigger}</span><span class="rounded-full bg-primary/15 px-1.5 py-0.2 text-[9px] font-bold text-primary">${data.toolsMenu.badge}</span></span>${chevronDown}</summary><div class="mobile-submenu-panel"><div class="mobile-submenu-panel-inner mt-2 border-t border-border/60 pt-3 space-y-1.5">${mobileToolLinks}<div class="pt-2 border-t border-border/40 text-center"><a href="${toolsHref}" class="text-xs font-semibold text-primary hover:underline">${data.toolsMenu.viewAllToolsLabel} →</a></div></div></div></details><div class="mt-2 space-y-1">${mobileDirectLinks}<a href="${contactHref}" class="flex min-h-11 items-center rounded-xl px-4 text-sm font-medium text-muted-foreground hover:bg-secondary/60 hover:text-foreground transition-colors">${data.contactLabel}</a></div><div class="mt-4 pt-4 border-t border-border/80 flex flex-col gap-2.5"><a href="${whatsappHref}" target="_blank" rel="noopener noreferrer" aria-label="${escapeAttr(data.whatsappAriaLabel)}" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] px-4 py-3 text-sm font-semibold text-white shadow-md shadow-[#25D366]/20 transition-colors">${whatsappIconSvg}<span>${data.whatsappButton}</span></a><a href="${phoneHref}" aria-label="${escapeAttr(data.callAriaLabel)}" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-primary/40 bg-primary/5 px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-primary/10 transition-colors">${renderIcon('phone', 'size-4 shrink-0 text-primary', '2')}<span>${data.callButton}:</span><span dir="ltr">${WHATSAPP_DISPLAY_NUMBER}</span></a><a href="${safeToggleHref}" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border/80 bg-card py-2.5 text-xs font-semibold text-foreground/80 hover:bg-secondary transition-colors">${renderIcon('globe', 'size-4 text-muted-foreground', '2')}<span>${data.toggleLabel}</span></a></div></nav></div>`;
}
