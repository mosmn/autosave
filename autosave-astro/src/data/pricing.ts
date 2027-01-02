import type { ImageMetadata } from 'astro';
import type { Language } from '../lib/i18n';
import tabbyLogo from '../assets/images/tabby.png';
import tammaraLogo from '../assets/images/tammara.png';

export type PricingPlanId = 'drop-off' | 'pickup';
export type BnplProviderId = 'tabby' | 'tamara';

export interface PricingPlan {
  id: PricingPlanId;
  name: string;
  feeLabel: string;
  description: string;
  cta: string;
  features: string[];
  bnplHeading: string;
  bnplDescription: string;
  bnplPartnersLabel: string;
  featured: boolean;
}

export interface FeeBreakdownRow {
  id: string;
  item: string;
  pricingBasis: string;
  dropOff: string;
  pickup: string;
}

export interface FeeBreakdownTableContent {
  eyebrow: string;
  title: string;
  description: string;
  columns: {
    item: string;
    pricingBasis: string;
    dropOff: string;
    pickup: string;
  };
  rows: FeeBreakdownRow[];
  footnote: string;
}

export interface PriceGuaranteeStep {
  step: string;
  title: string;
  description: string;
}

export interface PriceGuaranteeContent {
  eyebrow: string;
  title: string;
  summary: string;
  shortBenefitDescription: string;
  featureBullet: string;
  highlights: string[];
  howItWorksTitle: string;
  steps: PriceGuaranteeStep[];
  faqQuestion: string;
  faqAnswer: string;
}

export interface BnplProvider {
  id: BnplProviderId;
  name: string;
  logoSrc: ImageMetadata;
  logoAlt: string;
  buttonAriaLabel: string;
  staticBadgeLabel: string;
  summary: string;
}

export interface BnplModalStep {
  number: string;
  timing: string;
  share: string;
  detail: string;
}

export interface BnplModalContent {
  triggerLinkLabel: string;
  closeAriaLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  providersLabel: string;
  scheduleTitle: string;
  steps: BnplModalStep[];
  note: string;
  whatsappCta: string;
}

export interface PricingLocaleContent {
  eyebrow: string;
  title: string;
  description: string;
  popular: string;
  note: string;
  plans: [PricingPlan, PricingPlan];
  breakdownTable: FeeBreakdownTableContent;
  guarantee: PriceGuaranteeContent;
  bnpl: {
    footerTitle: string;
    providers: [BnplProvider, BnplProvider];
    modal: BnplModalContent;
  };
}

const AR_GUARANTEE_BULLET =
  'بحث عن أفضل القطع بأقل سعر مع ضمان استرداد فرق السعر خلال 48 ساعة';

const EN_GUARANTEE_BULLET =
  'Multi-supplier spare parts search with a 48-hour price-difference refund guarantee';

export const PRICING_DATA: Record<Language, PricingLocaleContent> = {
  ar: {
    eyebrow: 'الأسعار',
    title: 'تسعير واضح لخدمة مكيف السيارة',
    description:
      'اختر الخطة المناسبة لك، وكلتاهما تشملان ضمان استرداد فرق السعر لقطع الغيار خلال 48 ساعة وفحص جودة بعد الإصلاح.',
    popular: 'الأكثر طلباً',
    note: '* إدارة خدمة التسليم للورشة مجانية مع الضمان، بينما تُحدد رسوم الاستلام والإرجاع عند الطلب. قطع الغيار تُحتسب بسعر المورد وأجرة الإصلاح تُوضح بشفافية بعد الفحص.',
    plans: [
      {
        id: 'drop-off',
        name: 'خدمة التسليم للورشة',
        feeLabel: 'إدارة الخدمة مجانية مع الضمان لعملائنا',
        description:
          'تُسلم سيارتك للورشة بنفسك، ونتولى مجاناً إدارة الصيانة، مقارنة موردي القطع، وفحص الجودة مع الضمان.',
        cta: 'احجز التسليم',
        features: [
          AR_GUARANTEE_BULLET,
          'فحص جودة بعد الإصلاح',
          'دعم مخصص عبر واتساب',
          'ضمان على الخدمة والقطع',
          'توصيل القطع للورشة مجاناً',
        ],
        bnplHeading: 'بدون دفع فوري—قسّط على 4 دفعات بدون فوائد',
        bnplDescription:
          'قسّم فاتورة الإصلاح وقطع الغيار على 4 دفعات متساوية بدون فوائد أو رسوم خفية عبر تابي أو تمارا.',
        bnplPartnersLabel: 'اضغط لمعرفة تفاصيل التقسيط:',
        featured: false,
      },
      {
        id: 'pickup',
        name: 'استلام وإرجاع',
        feeLabel: 'رسوم الاستلام والإرجاع تُحدد عند الطلب',
        description:
          'نستلم سيارتك من موقعك، نصلح المكيف في الورشة، ثم نعيدها إليك بعد فحص الجودة والانتهاء.',
        cta: 'احجز الاستلام',
        features: [
          'استلام وتسليم السيارة من موقعك',
          AR_GUARANTEE_BULLET,
          'فحص جودة بعد الإصلاح',
          'دعم مخصص عبر واتساب',
          'ضمان على الخدمة والقطع',
          'توصيل القطع للورشة مجاناً',
          'إرجاع السيارة بعد الانتهاء والفحص',
        ],
        bnplHeading: 'وزّع التكاليف على 4 دفعات بدون فوائد',
        bnplDescription:
          'قسّم إجمالي تكلفة الإصلاح والقطع على 4 دفعات شهرية مريحة بنسبة فائدة 0% وموافقة فورية عبر تابي أو تمارا.',
        bnplPartnersLabel: 'اضغط لمعرفة تفاصيل التقسيط:',
        featured: true,
      },
    ],
    breakdownTable: {
      eyebrow: 'تفاصيل التكلفة',
      title: 'مقارنة بنود التكلفة ورسوم الخدمة',
      description:
        'فصل واضح بين تكلفة قطع الغيار، أجرة العمل، إدارة الخدمة المجانية عند التسليم للورشة، ورسوم الاستلام والإرجاع.',
      columns: {
        item: 'البند',
        pricingBasis: 'آلية التسعير',
        dropOff: 'خدمة التسليم للورشة',
        pickup: 'خدمة الاستلام والإرجاع',
      },
      rows: [
        {
          id: 'parts',
          item: 'قطع الغيار',
          pricingBasis:
            'بسعر المورد مباشرة بعد مقارنة عدة موردين موثوقين مع ضمان استرداد الفرق خلال 48 ساعة',
          dropOff: 'بسعر المورد (مشمولة بضمان السعر)',
          pickup: 'بسعر المورد (مشمولة بضمان السعر)',
        },
        {
          id: 'labor',
          item: 'أجرة الإصلاح والعمل',
          pricingBasis:
            'تُحدد وتُعتمد معك بشفافية بعد الفحص الفني حسب نوع العطل وموديل السيارة',
          dropOff: 'تُحدد بعد الفحص الفني',
          pickup: 'تُحدد بعد الفحص الفني',
        },
        {
          id: 'management',
          item: 'إدارة الخدمة، مقارنة الأسعار، فحص الجودة والضمان',
          pricingBasis:
            'تشمل تنسيق الورشة، توصيل القطع للورشة، فحص الجودة النهائي، والمتابعة عبر واتساب',
          dropOff: 'مجانية مع الضمان',
          pickup: 'مشمولة ضمن الخدمة مع الضمان',
        },
        {
          id: 'logistics',
          item: 'لوجستيات الاستلام والإرجاع من موقعك',
          pricingBasis:
            'رسوم نقل واستلام وإرجاع السيارة تُحدد عند الطلب حسب الموقع داخل الرياض',
          dropOff: 'غير مطبّقة (تسليم ذاتي للورشة)',
          pickup: 'تُحدد عند الطلب حسب الموقع',
        },
      ],
      footnote:
        '* لا توجد رسوم مخفية: تتم مشاركة جميع التفاصيل وأخذ موافقتك قبل بدء أي إصلاح.',
    },
    guarantee: {
      eyebrow: 'ضمان السعر',
      title: 'ضمان أفضل سعر لقطع الغيار',
      summary:
        'نبحث عن أفضل الأسعار من عدة موردين موثوقين لنفس القطعة. إذا وجدت سعراً أقل لنفس القطعة بنفس الجودة، نرد لك فرق السعر خلال 48 ساعة.',
      shortBenefitDescription:
        'وجدت نفس القطعة بسعر أقل وبنفس الجودة؟ نرد لك فرق السعر خلال 48 ساعة.',
      featureBullet: AR_GUARANTEE_BULLET,
      highlights: [
        'مقارنة أسعار متعددة',
        'موردون موثوقون',
        'استرداد الفرق خلال 48 ساعة',
        'شفافية كاملة',
      ],
      howItWorksTitle: 'كيف يعمل ضمان السعر؟',
      steps: [
        {
          step: '1',
          title: 'نبحث ونقارن',
          description:
            'نتواصل مع عدة موردين موثوقين لنفس القطعة ونقارن الأسعار المتاحة.',
        },
        {
          step: '2',
          title: 'نختار الأفضل',
          description:
            'نختار أفضل سعر مع ضمان جودة القطعة وتوافقها مع سيارتك.',
        },
        {
          step: '3',
          title: 'استرداد الفرق خلال 48 ساعة',
          description:
            'إذا وجدت نفس القطعة بنفس الجودة بسعر أقل، نرد لك فرق السعر خلال 48 ساعة.',
        },
      ],
      faqQuestion: 'كيف تضمنون أفضل سعر لقطع الغيار؟',
      faqAnswer:
        'نقارن أسعار قطع الغيار من عدة موردين موثوقين ونختار الأفضل سعراً مع ضمان الجودة. إذا وجدت سعراً أقل لنفس القطعة بنفس الجودة، نرد لك فرق السعر خلال 48 ساعة.',
    },
    bnpl: {
      footerTitle: 'التقسيط المتاح بدون فوائد',
      providers: [
        {
          id: 'tabby',
          name: 'تابي',
          logoSrc: tabbyLogo,
          logoAlt: 'شعار تابي للتقسيط بدون فوائد',
          buttonAriaLabel: 'عرض تفاصيل التقسيط على 4 دفعات عبر تابي',
          staticBadgeLabel: 'متاح التقسيط عبر تابي في السعودية',
          summary: 'قسّم فاتورتك على 4 دفعات شهرية متساوية بدون فوائد في السعودية.',
        },
        {
          id: 'tamara',
          name: 'تمارا',
          logoSrc: tammaraLogo,
          logoAlt: 'شعار تمارا للتقسيط بدون فوائد',
          buttonAriaLabel: 'عرض تفاصيل التقسيط على 4 دفعات عبر تمارا',
          staticBadgeLabel: 'متاح التقسيط عبر تمارا في السعودية',
          summary: 'ادفع تكلفة الإصلاح والقطع على 4 دفعات بدون فوائد وبموافقة فورية.',
        },
      ],
      modal: {
        triggerLinkLabel: 'كيف يعمل التقسيط على 4 دفعات؟',
        closeAriaLabel: 'إغلاق نافذة تفاصيل التقسيط',
        badge: '0% فوائد • متاح في السعودية',
        title: 'قسّط تكلفة الإصلاح والقطع على 4 دفعات بدون فوائد',
        subtitle:
          'بعد الفحص الفني واعتماد عرض السعر، يمكنك تقسيم كامل الفاتورة عبر تابي أو تمارا بدون أي فوائد إضافية.',
        providersLabel: 'شركاء التقسيط المعتمدون لدينا',
        scheduleTitle: 'جدول الدفعات الأربع',
        steps: [
          {
            number: '1',
            timing: 'اليوم عند الدفع',
            share: '25%',
            detail: 'الدفعة الأولى عند تأكيد الفاتورة',
          },
          {
            number: '2',
            timing: 'بعد شهر واحد',
            share: '25%',
            detail: 'الدفعة الثانية بدون فوائد',
          },
          {
            number: '3',
            timing: 'بعد شهرين',
            share: '25%',
            detail: 'الدفعة الثالثة بدون فوائد',
          },
          {
            number: '4',
            timing: 'بعد 3 أشهر',
            share: '25%',
            detail: 'الدفعة الرابعة والأخيرة بدون فوائد',
          },
        ],
        note: 'يتم تأكيد خيار التقسيط المناسب بعد الفحص الفني ومعرفة التكلفة النهائية، وتخضع الموافقة لشروط مزود الخدمة في السعودية.',
        whatsappCta: 'احجز الآن عبر واتساب واسأل عن التقسيط',
      },
    },
  },
  en: {
    eyebrow: 'Pricing',
    title: 'Simple, Transparent Car AC Service Pricing',
    description:
      'Choose the plan that fits your schedule. Both include our 48-hour spare parts price-difference refund guarantee and post-repair quality inspection.',
    popular: 'Most Popular',
    note: '* Drop-Off service management is free with warranty, while Pickup & Return logistics fees are quoted on request. Spare parts are billed at supplier cost and repair labor is quoted transparently after inspection.',
    plans: [
      {
        id: 'drop-off',
        name: 'Drop-Off Service',
        feeLabel: 'Free service management with warranty',
        description:
          'Deliver your car to the workshop yourself, and we handle maintenance management, multi-supplier parts sourcing, and quality control free with warranty.',
        cta: 'Book Drop-Off',
        features: [
          EN_GUARANTEE_BULLET,
          'Post-repair quality inspection',
          'Dedicated WhatsApp support',
          'Service and parts warranty included',
          'Free spare parts delivery to the workshop',
        ],
        bnplHeading: 'No upfront stress—split into 4 interest-free payments',
        bnplDescription:
          'Divide your full repair and spare parts invoice into 4 equal 0% interest payments with Tabby or Tamara.',
        bnplPartnersLabel: 'Tap to view 4-payment details:',
        featured: false,
      },
      {
        id: 'pickup',
        name: 'Pickup & Return',
        feeLabel: 'Pickup & return logistics fee quoted on request',
        description:
          'We pick up your car from your location, complete the AC repair at our workshop, and return it after quality inspection.',
        cta: 'Book Pickup',
        features: [
          'Door-to-door car pickup and return',
          EN_GUARANTEE_BULLET,
          'Post-repair quality inspection',
          'Dedicated WhatsApp support',
          'Service and parts warranty included',
          'Free spare parts delivery to the workshop',
          'Vehicle returned after final quality check',
        ],
        bnplHeading: 'Spread costs over 4 interest-free payments',
        bnplDescription:
          'Split your total repair and parts cost into 4 comfortable monthly installments at 0% interest with instant approval via Tabby or Tamara.',
        bnplPartnersLabel: 'Tap to view 4-payment details:',
        featured: true,
      },
    ],
    breakdownTable: {
      eyebrow: 'Fee Breakdown',
      title: 'Parts vs. Service Management Fee Breakdown',
      description:
        'A transparent split between spare parts at supplier cost, inspection-quoted labor, free Drop-Off management with warranty, and on-request Pickup logistics.',
      columns: {
        item: 'Cost Component',
        pricingBasis: 'How It Is Priced',
        dropOff: 'Drop-Off Service',
        pickup: 'Pickup & Return',
      },
      rows: [
        {
          id: 'parts',
          item: 'AC Spare Parts',
          pricingBasis:
            'Billed at supplier cost after multi-supplier comparison, backed by our 48-hour price-difference refund guarantee',
          dropOff: 'At supplier cost (price-match guaranteed)',
          pickup: 'At supplier cost (price-match guaranteed)',
        },
        {
          id: 'labor',
          item: 'Repair Labor',
          pricingBasis:
            'Quoted transparently after technical inspection based on fault scope and vehicle model',
          dropOff: 'Quoted after inspection',
          pickup: 'Quoted after inspection',
        },
        {
          id: 'management',
          item: 'Service Management, Parts Sourcing, Quality Check & Warranty',
          pricingBasis:
            'Covers workshop coordination, free part delivery to the workshop, quality verification, and WhatsApp support',
          dropOff: 'Free with warranty',
          pickup: 'Included with warranty',
        },
        {
          id: 'logistics',
          item: 'Door-to-Door Pickup & Return Logistics',
          pricingBasis:
            'Vehicle collection and return fee quoted on request based on your location in Riyadh',
          dropOff: 'Not applicable (self drop-off)',
          pickup: 'Quoted on request by location',
        },
      ],
      footnote:
        '* No hidden charges: every line item is shared for your approval before repair work begins.',
    },
    guarantee: {
      eyebrow: 'Price Guarantee',
      title: 'Best Price Guarantee on Spare Parts',
      summary:
        'We compare multiple certified suppliers for the same part to secure the best price. If you find a lower price for the same part with equal quality, we refund the price difference within 48 hours.',
      shortBenefitDescription:
        'Found the same part at a lower price with equal quality? We refund the price difference within 48 hours.',
      featureBullet: EN_GUARANTEE_BULLET,
      highlights: [
        'Multi-supplier comparison',
        'Certified suppliers only',
        '48-hour difference refund',
        'Full transparency',
      ],
      howItWorksTitle: 'How Our Price Guarantee Works',
      steps: [
        {
          step: '1',
          title: 'We Search & Compare',
          description:
            'We contact multiple certified suppliers for the same part and compare available prices.',
        },
        {
          step: '2',
          title: 'We Choose the Best',
          description:
            'We select the best value while verifying part quality and compatibility with your car.',
        },
        {
          step: '3',
          title: '48-Hour Difference Refund',
          description:
            'Found the same part with equal quality for less elsewhere? We refund the price difference within 48 hours.',
        },
      ],
      faqQuestion: 'How do you guarantee the best price on spare parts?',
      faqAnswer:
        'We compare prices from multiple certified suppliers for the same part and select the best value with guaranteed quality. If you find a lower price for the same part with equal quality, we refund the price difference within 48 hours.',
    },
    bnpl: {
      footerTitle: 'Interest-free split payments',
      providers: [
        {
          id: 'tabby',
          name: 'Tabby',
          logoSrc: tabbyLogo,
          logoAlt: 'Tabby interest-free installments logo',
          buttonAriaLabel: 'View 4 interest-free payments details with Tabby',
          staticBadgeLabel: 'Split payments available with Tabby in Saudi Arabia',
          summary: 'Split your invoice into 4 equal monthly payments with 0% interest in Saudi Arabia.',
        },
        {
          id: 'tamara',
          name: 'Tamara',
          logoSrc: tammaraLogo,
          logoAlt: 'Tamara interest-free installments logo',
          buttonAriaLabel: 'View 4 interest-free payments details with Tamara',
          staticBadgeLabel: 'Split payments available with Tamara in Saudi Arabia',
          summary: 'Pay for AC repairs and spare parts in 4 interest-free installments with fast approval.',
        },
      ],
      modal: {
        triggerLinkLabel: 'How 4 interest-free payments work',
        closeAriaLabel: 'Close installment payment details modal',
        badge: '0% Interest • Available in Saudi Arabia',
        title: 'Split Repair & Parts Into 4 Interest-Free Payments',
        subtitle:
          'Once your AC inspection and quote are approved, you can split the full invoice into 4 equal payments with Tabby or Tamara at 0% interest.',
        providersLabel: 'Supported installment partners',
        scheduleTitle: 'How the 4 payments work',
        steps: [
          {
            number: '1',
            timing: 'Today at checkout',
            share: '25%',
            detail: 'First payment upon invoice confirmation',
          },
          {
            number: '2',
            timing: 'In 1 month',
            share: '25%',
            detail: 'Second installment with 0% interest',
          },
          {
            number: '3',
            timing: 'In 2 months',
            share: '25%',
            detail: 'Third installment with 0% interest',
          },
          {
            number: '4',
            timing: 'In 3 months',
            share: '25%',
            detail: 'Final installment with 0% interest',
          },
        ],
        note: 'Installment eligibility and final payment schedule are confirmed after technical inspection, subject to Tabby or Tamara Saudi Arabia approval terms.',
        whatsappCta: 'Book on WhatsApp & Ask About Installments',
      },
    },
  },
};

export function getPricingData(lang: Language): PricingLocaleContent {
  return PRICING_DATA[lang];
}
