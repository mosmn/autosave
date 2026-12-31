/**
 * Vehicle AC Refrigerant & Oil Capacity Specifications
 * Specially calibrated for Saudi Arabia & GCC extreme climate conditions.
 */

export interface FreonGenerationSpec {
  years: string;
  refrigerantType: 'R134a' | 'R1234yf';
  capacityGrams: number;
  capacityGramsDualAc?: number; // for SUVs with rear AC
  toleranceGrams: number;
  oilType: string;
  oilCapacityMl: number;
  lowPressurePsiSummer: string; // e.g. "30 - 38 PSI" (at 42-48°C ambient)
  highPressurePsiSummer: string; // e.g. "220 - 275 PSI"
  notesAr?: string;
  notesEn?: string;
}

export interface FreonVehicleSpec {
  brandSlug: string;
  brandNameAr: string;
  brandNameEn: string;
  modelSlug: string;
  modelNameAr: string;
  modelNameEn: string;
  category: 'sedan' | 'suv' | 'truck' | 'luxury';
  defaultGeneration: FreonGenerationSpec;
  generations: FreonGenerationSpec[];
  acSystemOverviewAr: string;
  acSystemOverviewEn: string;
  commonAcIssuesAr: string[];
  commonAcIssuesEn: string[];
  faqs: {
    questionAr: string;
    questionEn: string;
    answerAr: string;
    answerEn: string;
  }[];
}

export const freonSpecs: FreonVehicleSpec[] = [
  // ─── TOYOTA ──────────────────────────────────────────────────────────
  {
    brandSlug: 'toyota',
    brandNameAr: 'تويوتا',
    brandNameEn: 'Toyota',
    modelSlug: 'camry',
    modelNameAr: 'كامري',
    modelNameEn: 'Camry',
    category: 'sedan',
    defaultGeneration: {
      years: '2018 - 2024',
      refrigerantType: 'R134a',
      capacityGrams: 500,
      toleranceGrams: 30,
      oilType: 'PAG 46 (Denso ND-OIL 8)',
      oilCapacityMl: 100,
      lowPressurePsiSummer: '30 - 38 PSI',
      highPressurePsiSummer: '220 - 260 PSI',
      notesAr: 'كمبروسر كهربائي بنظام البلف الإلكتروني بدون كلتش تقليدي، يتطلب شحن الفريون بدقة بالجرام.',
      notesEn: 'Clutchless electronic control valve compressor; precise gram-scale charging is mandatory.',
    },
    generations: [
      {
        years: '2018 - 2024',
        refrigerantType: 'R134a',
        capacityGrams: 500,
        toleranceGrams: 30,
        oilType: 'PAG 46 (Denso ND-OIL 8)',
        oilCapacityMl: 100,
        lowPressurePsiSummer: '30 - 38 PSI',
        highPressurePsiSummer: '220 - 260 PSI',
        notesAr: 'موديلات هايبرد تستخدم زيت عازل كهربائياً ND-OIL 11 (POE) حصراً.',
        notesEn: 'Hybrid models strictly require electrically non-conductive ND-OIL 11 (POE).',
      },
      {
        years: '2012 - 2017',
        refrigerantType: 'R134a',
        capacityGrams: 550,
        toleranceGrams: 30,
        oilType: 'PAG 46 (ND-OIL 8)',
        oilCapacityMl: 120,
        lowPressurePsiSummer: '32 - 40 PSI',
        highPressurePsiSummer: '215 - 250 PSI',
      },
      {
        years: '2007 - 2011',
        refrigerantType: 'R134a',
        capacityGrams: 600,
        toleranceGrams: 30,
        oilType: 'PAG 46 (ND-OIL 8)',
        oilCapacityMl: 140,
        lowPressurePsiSummer: '32 - 40 PSI',
        highPressurePsiSummer: '210 - 245 PSI',
      },
    ],
    acSystemOverviewAr:
      'تعتمد تويوتا كامري في أجيالها الحديثة على كمبروسر إلكتروني متغير الإزاحة (Variable Displacement) من تصنيع دينسو. أي نقص أو زيادة في كمية الفريون بأكثر من 40 جرام تؤدي لضعف ملحوظ في التبريد خلال وقوف السيارة في زحمة الرياض.',
    acSystemOverviewEn:
      'Modern Toyota Camry models utilize Denso variable-displacement clutchless compressors. Any charge variance exceeding 40 grams causes significant cooling degradation during idle traffic.',
    commonAcIssuesAr: [
      'تلف بلف الكمبروسر الإلكتروني مما يسبب تبريد عند المشي فقط وهواء حار عند التوقف',
      'انسداد فلتر المقصورة خلف الدرج يضعف دفع الهواء بنسبة 50%',
      'تسريب من صوفة الكمبروسر بعد سنوات من الاستخدام الشاق',
    ],
    commonAcIssuesEn: [
      'Electronic control valve failure causing cooling only while driving',
      'Clogged cabin filter restricting blower airflow by up to 50%',
      'Compressor shaft seal leak after extended high-heat use',
    ],
    faqs: [
      {
        questionAr: 'كم جرام فريون تاخذ كامري 2018 - 2024؟',
        questionEn: 'How many grams of Freon does a 2018-2024 Camry take?',
        answerAr: 'تاخذ تويوتا كامري موديل 2018 إلى 2024 ما يعادل 500 جرام (± 30 جرام) من فريون R134a.',
        answerEn: 'The 2018-2024 Camry requires 500g (± 30g) of R134a refrigerant.',
      },
      {
        questionAr: 'ما هو نوع الزيت المناسب لكمبروسر كامري؟',
        questionEn: 'What is the recommended compressor oil for Camry?',
        answerAr: 'زيت PAG 46 بلزوجة منخفضة (معيار Denso ND-OIL 8). ولموديلات الهايبرد يستخدم زيت POE عازل ND-11.',
        answerEn: 'PAG 46 (Denso ND-OIL 8 standard). Camry Hybrid requires dielectric POE ND-11 oil.',
      },
    ],
  },
  {
    brandSlug: 'toyota',
    brandNameAr: 'تويوتا',
    brandNameEn: 'Toyota',
    modelSlug: 'corolla',
    modelNameAr: 'كورولا',
    modelNameEn: 'Corolla',
    category: 'sedan',
    defaultGeneration: {
      years: '2019 - 2024',
      refrigerantType: 'R134a',
      capacityGrams: 450,
      toleranceGrams: 30,
      oilType: 'PAG 46 (ND-OIL 8)',
      oilCapacityMl: 90,
      lowPressurePsiSummer: '30 - 38 PSI',
      highPressurePsiSummer: '215 - 255 PSI',
    },
    generations: [
      {
        years: '2019 - 2024',
        refrigerantType: 'R134a',
        capacityGrams: 450,
        toleranceGrams: 30,
        oilType: 'PAG 46 (ND-OIL 8)',
        oilCapacityMl: 90,
        lowPressurePsiSummer: '30 - 38 PSI',
        highPressurePsiSummer: '215 - 255 PSI',
      },
      {
        years: '2014 - 2018',
        refrigerantType: 'R134a',
        capacityGrams: 470,
        toleranceGrams: 30,
        oilType: 'PAG 46 (ND-OIL 8)',
        oilCapacityMl: 100,
        lowPressurePsiSummer: '30 - 38 PSI',
        highPressurePsiSummer: '210 - 250 PSI',
      },
      {
        years: '2008 - 2013',
        refrigerantType: 'R134a',
        capacityGrams: 500,
        toleranceGrams: 30,
        oilType: 'PAG 46 (ND-OIL 8)',
        oilCapacityMl: 120,
        lowPressurePsiSummer: '32 - 40 PSI',
        highPressurePsiSummer: '210 - 245 PSI',
      },
    ],
    acSystemOverviewAr:
      'نظام تكييف كورولا يتميز بالمتانة العالية وسرعة التبريد. الكمبروسر حساس جداً للشحن اليدوي بالعلب العشوائية، لذلك يُنصح بالشحن بميزان إلكتروني لضبط الـ 450 جرام بدقة.',
    acSystemOverviewEn:
      'Corolla AC systems are renowned for durability. However, sensitive electronic valving requires precise 450g scale charging rather than generic can refilling.',
    commonAcIssuesAr: [
      'انسداد الفلتر بالأتربة الناعمة في الرياض',
      'تجمع الأوساخ على رديتر المكيف الخارجي',
      'تلف بلف التمدد الداخلي',
    ],
    commonAcIssuesEn: [
      'Dust accumulation in cabin filter',
      'Condenser face blockage from road dust and sand',
      'Expansion valve sticking',
    ],
    faqs: [
      {
        questionAr: 'كم جرام فريون تويوتا كورولا؟',
        questionEn: 'How much Freon does a Toyota Corolla need?',
        answerAr: 'تحتاج تويوتا كورولا الحديثة إلى 450 جرام فريون R134a.',
        answerEn: 'Modern Toyota Corollas require 450 grams of R134a refrigerant.',
      },
    ],
  },
  {
    brandSlug: 'toyota',
    brandNameAr: 'تويوتا',
    brandNameEn: 'Toyota',
    modelSlug: 'land-cruiser',
    modelNameAr: 'لاندكروزر',
    modelNameEn: 'Land Cruiser',
    category: 'suv',
    defaultGeneration: {
      years: '2022 - 2024 (LC300)',
      refrigerantType: 'R1234yf',
      capacityGrams: 750,
      capacityGramsDualAc: 950,
      toleranceGrams: 30,
      oilType: 'ND-OIL 12 / PAG 46 YF',
      oilCapacityMl: 180,
      lowPressurePsiSummer: '32 - 42 PSI',
      highPressurePsiSummer: '230 - 280 PSI',
      notesAr: 'فئات LC300 بمكيفين أمامي وخلفي وثلاجة تاخذ 950 جرام تقريباً.',
      notesEn: 'LC300 equipped with dual AC (front/rear) and coolbox takes ~950g.',
    },
    generations: [
      {
        years: '2022 - 2024 (LC300)',
        refrigerantType: 'R1234yf',
        capacityGrams: 750,
        capacityGramsDualAc: 950,
        toleranceGrams: 30,
        oilType: 'ND-OIL 12 / PAG 46 YF',
        oilCapacityMl: 180,
        lowPressurePsiSummer: '32 - 42 PSI',
        highPressurePsiSummer: '230 - 280 PSI',
      },
      {
        years: '2008 - 2021 (LC200)',
        refrigerantType: 'R134a',
        capacityGrams: 750,
        capacityGramsDualAc: 950,
        toleranceGrams: 50,
        oilType: 'PAG 46 (ND-OIL 8)',
        oilCapacityMl: 200,
        lowPressurePsiSummer: '35 - 45 PSI',
        highPressurePsiSummer: '225 - 270 PSI',
        notesAr: 'أغلب سيارات اللاندكروزر بالسعودية بمكيفين (Dual AC) وتحتاج 950 جرام.',
        notesEn: 'Most Saudi market LC200s have dual A/C and require 950g.',
      },
      {
        years: '1998 - 2007 (LC100)',
        refrigerantType: 'R134a',
        capacityGrams: 800,
        capacityGramsDualAc: 1050,
        toleranceGrams: 50,
        oilType: 'PAG 46 (ND-OIL 8)',
        oilCapacityMl: 220,
        lowPressurePsiSummer: '35 - 45 PSI',
        highPressurePsiSummer: '220 - 265 PSI',
      },
    ],
    acSystemOverviewAr:
      'نظام التكييف المزدوج في اللاندكروزر يمتلك شبكة مواسير طويلة تمتد حتى الصدام الخلفي والسقف وثلاجة الكونسول. يتطلب فحص تسريب دوري بمادة الفلورسنت أو الليزر نظراً لطول دورة التكييف.',
    acSystemOverviewEn:
      'The dual AC architecture features extensive rear piping to third-row roof vents and center console coolbox. Laser/dye leak inspections are crucial for this extensive network.',
    commonAcIssuesAr: [
      'تسريب فريون من مواسير التكييف الخلفية تحت الشاصيه بسبب الصخور أو الاحتكاك',
      'تلف بلف ثلاجة الكونسول الوسطى',
      'تراجع كفاءة كلتش الكمبروسر عند درجات الحرارة فوق 48 مئوية',
    ],
    commonAcIssuesEn: [
      'Underbody rear AC line corrosion or rock puncture',
      'Center console coolbox expansion valve leak',
      'Compressor clutch slippage at extreme ambient temps (48°C+)',
    ],
    faqs: [
      {
        questionAr: 'كم علبة فريون لاندكروزر مكيفين؟',
        questionEn: 'How much freon does a Dual AC Land Cruiser take?',
        answerAr: 'اللاندكروزر مكيفين وثلاجة يحتاج حوالي 950 إلى 1000 جرام (حوالي 3 علب صغيرة أو ما يعادل 1 كيلوجرام من أسطوانة الفريون الأصلية).',
        answerEn: 'Dual AC Land Cruisers with coolbox take approx 950g to 1000g of refrigerant.',
      },
    ],
  },
  {
    brandSlug: 'toyota',
    brandNameAr: 'تويوتا',
    brandNameEn: 'Toyota',
    modelSlug: 'hilux',
    modelNameAr: 'هايلكس',
    modelNameEn: 'Hilux',
    category: 'truck',
    defaultGeneration: {
      years: '2016 - 2024',
      refrigerantType: 'R134a',
      capacityGrams: 500,
      toleranceGrams: 30,
      oilType: 'PAG 46 (ND-OIL 8)',
      oilCapacityMl: 120,
      lowPressurePsiSummer: '32 - 40 PSI',
      highPressurePsiSummer: '215 - 255 PSI',
    },
    generations: [
      {
        years: '2016 - 2024',
        refrigerantType: 'R134a',
        capacityGrams: 500,
        toleranceGrams: 30,
        oilType: 'PAG 46 (ND-OIL 8)',
        oilCapacityMl: 120,
        lowPressurePsiSummer: '32 - 40 PSI',
        highPressurePsiSummer: '215 - 255 PSI',
      },
      {
        years: '2006 - 2015',
        refrigerantType: 'R134a',
        capacityGrams: 550,
        toleranceGrams: 30,
        oilType: 'PAG 46 (ND-OIL 8)',
        oilCapacityMl: 130,
        lowPressurePsiSummer: '32 - 40 PSI',
        highPressurePsiSummer: '210 - 250 PSI',
      },
    ],
    acSystemOverviewAr:
      'مكيف الهايلكس مصمم للخدمة الشاقة وظروف البر والغبار. المشكلة الأكثر شيوعاً هي انسداد رديتر المكيف بالأتربة وانسداد فلتر المكيف مما يرفع حرارة وضغط الكمبروسر.',
    acSystemOverviewEn:
      'Hilux AC is built for extreme dust and off-road stress. Regular condenser washing and cabin filter cleaning are vital to prevent high pressure buildup.',
    commonAcIssuesAr: ['تراكم الرمال على المكثف الخارجي', 'ضعف سير المكيف والشداد', 'تلف مروحة الكلتش الميكانيكية'],
    commonAcIssuesEn: ['Sand caking on external condenser', 'AC drive belt stretch/squeal', 'Mechanical fan clutch weakness'],
    faqs: [
      {
        questionAr: 'كمية فريون هايلكس 2016 فما فوق؟',
        questionEn: 'Freon capacity for Hilux 2016+?',
        answerAr: 'تاخذ الهايلكس 500 جرام فريون R134a مع زيت PAG 46.',
        answerEn: 'Hilux takes 500g of R134a with PAG 46 compressor oil.',
      },
    ],
  },
  {
    brandSlug: 'toyota',
    brandNameAr: 'تويوتا',
    brandNameEn: 'Toyota',
    modelSlug: 'fortuner',
    modelNameAr: 'فورتشنر',
    modelNameEn: 'Fortuner',
    category: 'suv',
    defaultGeneration: {
      years: '2016 - 2024',
      refrigerantType: 'R134a',
      capacityGrams: 550,
      capacityGramsDualAc: 750,
      toleranceGrams: 30,
      oilType: 'PAG 46 (ND-OIL 8)',
      oilCapacityMl: 150,
      lowPressurePsiSummer: '32 - 40 PSI',
      highPressurePsiSummer: '220 - 265 PSI',
    },
    generations: [
      {
        years: '2016 - 2024',
        refrigerantType: 'R134a',
        capacityGrams: 550,
        capacityGramsDualAc: 750,
        toleranceGrams: 30,
        oilType: 'PAG 46 (ND-OIL 8)',
        oilCapacityMl: 150,
        lowPressurePsiSummer: '32 - 40 PSI',
        highPressurePsiSummer: '220 - 265 PSI',
      },
      {
        years: '2006 - 2015',
        refrigerantType: 'R134a',
        capacityGrams: 580,
        capacityGramsDualAc: 780,
        toleranceGrams: 30,
        oilType: 'PAG 46 (ND-OIL 8)',
        oilCapacityMl: 160,
        lowPressurePsiSummer: '32 - 42 PSI',
        highPressurePsiSummer: '215 - 260 PSI',
      },
    ],
    acSystemOverviewAr: 'تتوفر فورتشنر بمكيف خلفي مستقل لركاب الصفين الثاني والثالث، وتحتاج 750 جرام في طراز المكيف المزدوج.',
    acSystemOverviewEn: 'Fortuner models equipped with independent rear cabin AC take 750g of R134a.',
    commonAcIssuesAr: ['تسريب من وصلات المكيف الخلفي', 'صوت صفير من مروحة الثلاجة الخلفية'],
    commonAcIssuesEn: ['Rear AC tube O-ring leak', 'Rear evaporator blower whistling'],
    faqs: [
      {
        questionAr: 'كم فريون فورتشنر مكيفين؟',
        questionEn: 'Freon capacity for Fortuner Dual AC?',
        answerAr: 'الفورتشنر مكيفين تاخذ 750 جرام فريون R134a.',
        answerEn: 'Fortuner with Dual AC requires 750g of R134a.',
      },
    ],
  },
  {
    brandSlug: 'toyota',
    brandNameAr: 'تويوتا',
    brandNameEn: 'Toyota',
    modelSlug: 'yaris',
    modelNameAr: 'يارس',
    modelNameEn: 'Yaris',
    category: 'sedan',
    defaultGeneration: {
      years: '2018 - 2024',
      refrigerantType: 'R134a',
      capacityGrams: 380,
      toleranceGrams: 20,
      oilType: 'PAG 46 (ND-OIL 8)',
      oilCapacityMl: 80,
      lowPressurePsiSummer: '28 - 36 PSI',
      highPressurePsiSummer: '210 - 245 PSI',
    },
    generations: [
      {
        years: '2018 - 2024',
        refrigerantType: 'R134a',
        capacityGrams: 380,
        toleranceGrams: 20,
        oilType: 'PAG 46 (ND-OIL 8)',
        oilCapacityMl: 80,
        lowPressurePsiSummer: '28 - 36 PSI',
        highPressurePsiSummer: '210 - 245 PSI',
      },
      {
        years: '2014 - 2017',
        refrigerantType: 'R134a',
        capacityGrams: 400,
        toleranceGrams: 25,
        oilType: 'PAG 46 (ND-OIL 8)',
        oilCapacityMl: 90,
        lowPressurePsiSummer: '30 - 38 PSI',
        highPressurePsiSummer: '210 - 245 PSI',
      },
    ],
    acSystemOverviewAr:
      'دورة تكييف يارس صغيرة جداً (380 جرام فقط). تعبئة زيادة 50 جرام فقط تخنق الكمبروسر وتوقف التبريد في الظهر.',
    acSystemOverviewEn:
      'Yaris has a compact loop (380g). Overcharging by just 50g chokes the compressor and cuts cooling in midday heat.',
    commonAcIssuesAr: ['حساسية عالية للشحن الزائد', 'ضعف تبريد عند الوقوف التام في الزحمة'],
    commonAcIssuesEn: ['High sensitivity to overcharging', 'Weak cooling at complete idle stop'],
    faqs: [
      {
        questionAr: 'كم تاخذ يارس فريون؟',
        questionEn: 'How much freon does a Yaris take?',
        answerAr: 'تاخذ يارس 380 إلى 400 جرام فقط، وتعبئتها تتطلب ميزاناً رقمياً حصراً.',
        answerEn: 'Yaris takes only 380g to 400g, strictly requiring a digital scale charge.',
      },
    ],
  },

  // ─── HYUNDAI ─────────────────────────────────────────────────────────
  {
    brandSlug: 'hyundai',
    brandNameAr: 'هيونداي',
    brandNameEn: 'Hyundai',
    modelSlug: 'elantra',
    modelNameAr: 'النترا',
    modelNameEn: 'Elantra',
    category: 'sedan',
    defaultGeneration: {
      years: '2021 - 2024',
      refrigerantType: 'R134a',
      capacityGrams: 450,
      toleranceGrams: 25,
      oilType: 'PAG 46 (FD46XG)',
      oilCapacityMl: 110,
      lowPressurePsiSummer: '30 - 38 PSI',
      highPressurePsiSummer: '215 - 260 PSI',
      notesAr: 'كمبروسر Hanon / Doowon ببلف كهربائي، حساس جداً لنوعية الفريون والزيت.',
      notesEn: 'Hanon/Doowon electronic control compressor, sensitive to gas purity.',
    },
    generations: [
      {
        years: '2021 - 2024',
        refrigerantType: 'R134a',
        capacityGrams: 450,
        toleranceGrams: 25,
        oilType: 'PAG 46 (FD46XG)',
        oilCapacityMl: 110,
        lowPressurePsiSummer: '30 - 38 PSI',
        highPressurePsiSummer: '215 - 260 PSI',
      },
      {
        years: '2016 - 2020',
        refrigerantType: 'R134a',
        capacityGrams: 500,
        toleranceGrams: 25,
        oilType: 'PAG 46',
        oilCapacityMl: 120,
        lowPressurePsiSummer: '32 - 40 PSI',
        highPressurePsiSummer: '215 - 255 PSI',
      },
      {
        years: '2011 - 2015 (MD)',
        refrigerantType: 'R134a',
        capacityGrams: 500,
        toleranceGrams: 30,
        oilType: 'PAG 46',
        oilCapacityMl: 130,
        lowPressurePsiSummer: '32 - 40 PSI',
        highPressurePsiSummer: '210 - 250 PSI',
      },
    ],
    acSystemOverviewAr:
      'نظام تكييف هيونداي النترا من أكثر الأنظمة المنتشرة بالرياض. العطل الشهير هو تلف بلف التحكم الإلكتروني (Control Valve) للكمبروسر، حيث يظن العميل أن الكمبروسر خربان بالكامل بينما تغيير البلف فقط يحل المشكلة بتكلفة أقل بكثير.',
    acSystemOverviewEn:
      'Elantra AC is hugely popular in KSA. The most common symptom is electronic control valve failure, often misdiagnosed as complete compressor failure.',
    commonAcIssuesAr: [
      'تلف بلف الكمبروسر الإلكتروني (يبرد أثناء المشي فقط)',
      'تسريب من ثلاجة المكيف داخل الطبلون في موديلات 2016-2019',
      'تراكم الأوساخ بين رديتر المكيف ورديتر المكينة',
    ],
    commonAcIssuesEn: [
      'Electronic control valve failure (cools on highway, warm at idle)',
      'Evaporator core leak behind dashboard (2016-2019 models)',
      'Debris trapped between condenser and radiator sandwich',
    ],
    faqs: [
      {
        questionAr: 'كمية فريون النترا بالجرام؟',
        questionEn: 'Elantra freon capacity in grams?',
        answerAr: 'تاخذ النترا موديلات 2021-2024 حوالي 450 جرام، وموديلات 2016-2020 تاخذ 500 جرام فريون R134a.',
        answerEn: '2021-2024 Elantra takes 450g; 2016-2020 models take 500g R134a.',
      },
    ],
  },
  {
    brandSlug: 'hyundai',
    brandNameAr: 'هيونداي',
    brandNameEn: 'Hyundai',
    modelSlug: 'sonata',
    modelNameAr: 'سوناتا',
    modelNameEn: 'Sonata',
    category: 'sedan',
    defaultGeneration: {
      years: '2020 - 2024',
      refrigerantType: 'R134a',
      capacityGrams: 520,
      toleranceGrams: 25,
      oilType: 'PAG 46',
      oilCapacityMl: 120,
      lowPressurePsiSummer: '30 - 38 PSI',
      highPressurePsiSummer: '220 - 265 PSI',
    },
    generations: [
      {
        years: '2020 - 2024',
        refrigerantType: 'R134a',
        capacityGrams: 520,
        toleranceGrams: 25,
        oilType: 'PAG 46',
        oilCapacityMl: 120,
        lowPressurePsiSummer: '30 - 38 PSI',
        highPressurePsiSummer: '220 - 265 PSI',
      },
      {
        years: '2015 - 2019',
        refrigerantType: 'R134a',
        capacityGrams: 550,
        toleranceGrams: 25,
        oilType: 'PAG 46',
        oilCapacityMl: 140,
        lowPressurePsiSummer: '32 - 40 PSI',
        highPressurePsiSummer: '215 - 255 PSI',
      },
      {
        years: '2010 - 2014 (YF)',
        refrigerantType: 'R134a',
        capacityGrams: 550,
        toleranceGrams: 30,
        oilType: 'PAG 46',
        oilCapacityMl: 150,
        lowPressurePsiSummer: '32 - 42 PSI',
        highPressurePsiSummer: '210 - 250 PSI',
      },
    ],
    acSystemOverviewAr:
      'تتميز سوناتا بتبريد قوي ولكن كمبروسرها يعتمد على صمام تحكم حساس للحرارة. ينصح بتنظيف رديتر المكيف سنوياً قبل بداية فصل الصيف.',
    acSystemOverviewEn:
      'Sonata features strong AC output driven by a variable displacement compressor. Pre-summer condenser flushing is strongly advised.',
    commonAcIssuesAr: ['تلف بلف الكمبروسر', 'تسريب رديتر المكيف من الزوايا السفلية'],
    commonAcIssuesEn: ['Compressor control valve wear', 'Condenser corner seam micro-leaks'],
    faqs: [
      {
        questionAr: 'كم علبة فريون سوناتا؟',
        questionEn: 'How much freon does a Sonata take?',
        answerAr: 'تاخذ سوناتا 520 إلى 550 جرام فريون R134a.',
        answerEn: 'Sonata takes 520g to 550g of R134a.',
      },
    ],
  },
  {
    brandSlug: 'hyundai',
    brandNameAr: 'هيونداي',
    brandNameEn: 'Hyundai',
    modelSlug: 'accent',
    modelNameAr: 'أكسنت',
    modelNameEn: 'Accent',
    category: 'sedan',
    defaultGeneration: {
      years: '2018 - 2024',
      refrigerantType: 'R134a',
      capacityGrams: 420,
      toleranceGrams: 25,
      oilType: 'PAG 46',
      oilCapacityMl: 90,
      lowPressurePsiSummer: '30 - 38 PSI',
      highPressurePsiSummer: '215 - 255 PSI',
    },
    generations: [
      {
        years: '2018 - 2024',
        refrigerantType: 'R134a',
        capacityGrams: 420,
        toleranceGrams: 25,
        oilType: 'PAG 46',
        oilCapacityMl: 90,
        lowPressurePsiSummer: '30 - 38 PSI',
        highPressurePsiSummer: '215 - 255 PSI',
      },
      {
        years: '2011 - 2017',
        refrigerantType: 'R134a',
        capacityGrams: 480,
        toleranceGrams: 25,
        oilType: 'PAG 46',
        oilCapacityMl: 100,
        lowPressurePsiSummer: '32 - 40 PSI',
        highPressurePsiSummer: '210 - 250 PSI',
      },
    ],
    acSystemOverviewAr: 'مكيف هيونداي أكسنت اقتصادي ويحتاج 420 جرام فقط. زيادة الشحن تضعف عزم السيارة وتوقف التبريد.',
    acSystemOverviewEn: 'Accent has an economical compact system taking 420g. Overfill stalls engine pickup and cuts AC cooling.',
    commonAcIssuesAr: ['تلف صوفة الكمبروسر', 'تآكل فلتر المجفف (Dryer)'],
    commonAcIssuesEn: ['Shaft seal leak', 'Receiver drier desiccant saturation'],
    faqs: [
      {
        questionAr: 'كمية فريون اكسنت؟',
        questionEn: 'Accent freon capacity?',
        answerAr: 'الأكسنت الحديثة تاخذ 420 جرام فريون R134a.',
        answerEn: 'Modern Accent takes 420g of R134a.',
      },
    ],
  },
  {
    brandSlug: 'hyundai',
    brandNameAr: 'هيونداي',
    brandNameEn: 'Hyundai',
    modelSlug: 'tucson',
    modelNameAr: 'توسان',
    modelNameEn: 'Tucson',
    category: 'suv',
    defaultGeneration: {
      years: '2021 - 2024',
      refrigerantType: 'R134a',
      capacityGrams: 550,
      toleranceGrams: 25,
      oilType: 'PAG 46',
      oilCapacityMl: 130,
      lowPressurePsiSummer: '30 - 38 PSI',
      highPressurePsiSummer: '220 - 265 PSI',
    },
    generations: [
      {
        years: '2021 - 2024',
        refrigerantType: 'R134a',
        capacityGrams: 550,
        toleranceGrams: 25,
        oilType: 'PAG 46',
        oilCapacityMl: 130,
        lowPressurePsiSummer: '30 - 38 PSI',
        highPressurePsiSummer: '220 - 265 PSI',
      },
      {
        years: '2016 - 2020',
        refrigerantType: 'R134a',
        capacityGrams: 580,
        toleranceGrams: 25,
        oilType: 'PAG 46',
        oilCapacityMl: 140,
        lowPressurePsiSummer: '32 - 40 PSI',
        highPressurePsiSummer: '215 - 260 PSI',
      },
    ],
    acSystemOverviewAr: 'توسان مزودة بدورة تكييف قوية مع فتحات تكييف خلفية في الكونسول، تتطلب 550 جرام فريون.',
    acSystemOverviewEn: 'Tucson features rear console vents and a capable 550g loop.',
    commonAcIssuesAr: ['تلف بلف الكمبروسر', 'تسريب رديتر المكيف'],
    commonAcIssuesEn: ['Control valve malfunction', 'Condenser face pinhole leak'],
    faqs: [
      {
        questionAr: 'كم فريون توسان؟',
        questionEn: 'Tucson freon capacity?',
        answerAr: 'تاخذ توسان 550 جرام فريون R134a.',
        answerEn: 'Tucson requires 550g of R134a.',
      },
    ],
  },

  // ─── NISSAN ──────────────────────────────────────────────────────────
  {
    brandSlug: 'nissan',
    brandNameAr: 'نيسان',
    brandNameEn: 'Nissan',
    modelSlug: 'patrol',
    modelNameAr: 'باترول',
    modelNameEn: 'Patrol',
    category: 'suv',
    defaultGeneration: {
      years: '2010 - 2024 (Y62)',
      refrigerantType: 'R134a',
      capacityGrams: 800,
      capacityGramsDualAc: 1000,
      toleranceGrams: 40,
      oilType: 'PAG 46 (Nissan Type S / DH-PS)',
      oilCapacityMl: 220,
      lowPressurePsiSummer: '35 - 45 PSI',
      highPressurePsiSummer: '225 - 280 PSI',
      notesAr: 'بطل الدروب بمكيفين وثلاجة يحتاج 1000 جرام فريون أمريكي أصلي مع فحص مواسير السقف الخلفية.',
      notesEn: 'Patrol Y62 dual AC + coolbox requires 1000g of R134a with rear line check.',
    },
    generations: [
      {
        years: '2010 - 2024 (Y62)',
        refrigerantType: 'R134a',
        capacityGrams: 800,
        capacityGramsDualAc: 1000,
        toleranceGrams: 40,
        oilType: 'PAG 46 (Nissan Type S / DH-PS)',
        oilCapacityMl: 220,
        lowPressurePsiSummer: '35 - 45 PSI',
        highPressurePsiSummer: '225 - 280 PSI',
      },
      {
        years: '1998 - 2010 (Y61 Safari)',
        refrigerantType: 'R134a',
        capacityGrams: 750,
        capacityGramsDualAc: 950,
        toleranceGrams: 50,
        oilType: 'PAG 100 (Nissan Type R)',
        oilCapacityMl: 200,
        lowPressurePsiSummer: '35 - 45 PSI',
        highPressurePsiSummer: '220 - 265 PSI',
      },
    ],
    acSystemOverviewAr:
      'يعتبر مكيف نيسان باترول "بطل الدروب" من أقوى أنظمة التكييف تحملاً للحرارة، ولكنه يحتوي على شبكة مواسير طويلة وثلاجة كونسول وتكييف سقف خلفي. أي نقص فريون يبدأ بفقدان برودة المكيف الخلفي أولاً.',
    acSystemOverviewEn:
      'Nissan Patrol Y62 has one of the strongest AC systems in the desert. Low refrigerant manifests first as warm rear cabin air or coolbox failure.',
    commonAcIssuesAr: [
      'تسريب مواسير المكيف الخلفية أسفل الشاصيه',
      'تلف كلتش الكمبروسر في محركات V8 5.6',
      'ضعف مروحة تبريد الرديتر الإضافية',
    ],
    commonAcIssuesEn: [
      'Underbody rear AC line corrosion/leak',
      'Compressor clutch wear on 5.6L V8',
      'Auxiliary condenser cooling fan degradation',
    ],
    faqs: [
      {
        questionAr: 'كمية فريون باترول بلاتينيوم مكيفين؟',
        questionEn: 'Patrol Platinum Dual AC freon capacity?',
        answerAr: 'ياخذ الباترول Y62 مكيفين وثلاجة 1000 جرام (1 كجم) فريون R134a أصلي.',
        answerEn: 'Patrol Y62 with dual AC and coolbox requires exactly 1000g (1 kg) of R134a.',
      },
    ],
  },
  {
    brandSlug: 'nissan',
    brandNameAr: 'نيسان',
    brandNameEn: 'Nissan',
    modelSlug: 'altima',
    modelNameAr: 'التيما',
    modelNameEn: 'Altima',
    category: 'sedan',
    defaultGeneration: {
      years: '2019 - 2024',
      refrigerantType: 'R134a',
      capacityGrams: 480,
      toleranceGrams: 25,
      oilType: 'PAG 46 (Type S)',
      oilCapacityMl: 110,
      lowPressurePsiSummer: '30 - 38 PSI',
      highPressurePsiSummer: '220 - 260 PSI',
    },
    generations: [
      {
        years: '2019 - 2024',
        refrigerantType: 'R134a',
        capacityGrams: 480,
        toleranceGrams: 25,
        oilType: 'PAG 46 (Type S)',
        oilCapacityMl: 110,
        lowPressurePsiSummer: '30 - 38 PSI',
        highPressurePsiSummer: '220 - 260 PSI',
      },
      {
        years: '2013 - 2018',
        refrigerantType: 'R134a',
        capacityGrams: 510,
        toleranceGrams: 25,
        oilType: 'PAG 46 (Type S)',
        oilCapacityMl: 120,
        lowPressurePsiSummer: '32 - 40 PSI',
        highPressurePsiSummer: '215 - 255 PSI',
      },
    ],
    acSystemOverviewAr: 'التيما تمتاز بتبريد ممتاز مع كمبروسر الكتروني. يلزم التأكد من سلامة حساس ضغط الفريون وحساس الثلاجة.',
    acSystemOverviewEn: 'Altima features reliable variable cooling. Freon pressure sensor inspection is essential.',
    commonAcIssuesAr: ['تلف بلف الكمبروسر', 'تسريب من ثلاجة المكيف داخل الطبلون'],
    commonAcIssuesEn: ['Electronic control valve failure', 'In-dash evaporator core leak'],
    faqs: [
      {
        questionAr: 'كم فريون التيما؟',
        questionEn: 'Altima freon capacity?',
        answerAr: 'تاخذ التيما الحديثة 480 جرام فريون R134a.',
        answerEn: 'Modern Altima requires 480g of R134a.',
      },
    ],
  },
  {
    brandSlug: 'nissan',
    brandNameAr: 'نيسان',
    brandNameEn: 'Nissan',
    modelSlug: 'sunny',
    modelNameAr: 'صني',
    modelNameEn: 'Sunny',
    category: 'sedan',
    defaultGeneration: {
      years: '2020 - 2024',
      refrigerantType: 'R134a',
      capacityGrams: 430,
      toleranceGrams: 25,
      oilType: 'PAG 46',
      oilCapacityMl: 90,
      lowPressurePsiSummer: '30 - 38 PSI',
      highPressurePsiSummer: '215 - 250 PSI',
    },
    generations: [
      {
        years: '2020 - 2024',
        refrigerantType: 'R134a',
        capacityGrams: 430,
        toleranceGrams: 25,
        oilType: 'PAG 46',
        oilCapacityMl: 90,
        lowPressurePsiSummer: '30 - 38 PSI',
        highPressurePsiSummer: '215 - 250 PSI',
      },
      {
        years: '2012 - 2019',
        refrigerantType: 'R134a',
        capacityGrams: 450,
        toleranceGrams: 25,
        oilType: 'PAG 100',
        oilCapacityMl: 100,
        lowPressurePsiSummer: '32 - 40 PSI',
        highPressurePsiSummer: '210 - 245 PSI',
      },
    ],
    acSystemOverviewAr: 'نيسان صني معروفة ببساطة ومتانة تكييفها. سعة الفريون 430 إلى 450 جرام.',
    acSystemOverviewEn: 'Sunny is known for a straightforward, robust cooling system (430g - 450g).',
    commonAcIssuesAr: ['انسداد فلتر المكيف', 'صوت صفير في سير المكيف'],
    commonAcIssuesEn: ['Clogged cabin filter', 'Belt slip noise'],
    faqs: [
      {
        questionAr: 'كم فريون نيسان صني؟',
        questionEn: 'Sunny freon capacity?',
        answerAr: 'تاخذ الصني 430 إلى 450 جرام فريون R134a.',
        answerEn: 'Sunny takes 430g to 450g of R134a.',
      },
    ],
  },

  // ─── CHEVROLET & GMC ──────────────────────────────────────────────────
  {
    brandSlug: 'chevrolet',
    brandNameAr: 'شيفروليه',
    brandNameEn: 'Chevrolet',
    modelSlug: 'tahoe',
    modelNameAr: 'تاهو',
    modelNameEn: 'Tahoe',
    category: 'suv',
    defaultGeneration: {
      years: '2021 - 2024',
      refrigerantType: 'R1234yf',
      capacityGrams: 800,
      capacityGramsDualAc: 980,
      toleranceGrams: 30,
      oilType: 'PAG 46 YF / GM Dexos',
      oilCapacityMl: 220,
      lowPressurePsiSummer: '35 - 45 PSI',
      highPressurePsiSummer: '230 - 285 PSI',
      notesAr: 'موديلات 2021 فما فوق تستخدم فريون R1234yf الجديد. سعة المكيفين 980 جرام.',
      notesEn: '2021+ models switch to R1234yf eco-gas; dual AC takes 980g.',
    },
    generations: [
      {
        years: '2021 - 2024',
        refrigerantType: 'R1234yf',
        capacityGrams: 800,
        capacityGramsDualAc: 980,
        toleranceGrams: 30,
        oilType: 'PAG 46 YF',
        oilCapacityMl: 220,
        lowPressurePsiSummer: '35 - 45 PSI',
        highPressurePsiSummer: '230 - 285 PSI',
      },
      {
        years: '2015 - 2020',
        refrigerantType: 'R134a',
        capacityGrams: 820,
        capacityGramsDualAc: 1020,
        toleranceGrams: 40,
        oilType: 'PAG 46',
        oilCapacityMl: 240,
        lowPressurePsiSummer: '35 - 45 PSI',
        highPressurePsiSummer: '225 - 275 PSI',
        notesAr: 'أشهر عطل هو تسريب رديتر المكيف (Condenser) من الزاوية العلوية.',
        notesEn: 'Well-known condenser weld leak at the upper bracket.',
      },
      {
        years: '2007 - 2014',
        refrigerantType: 'R134a',
        capacityGrams: 850,
        capacityGramsDualAc: 1100,
        toleranceGrams: 50,
        oilType: 'PAG 46',
        oilCapacityMl: 260,
        lowPressurePsiSummer: '35 - 45 PSI',
        highPressurePsiSummer: '220 - 270 PSI',
      },
    ],
    acSystemOverviewAr:
      'نظام تكييف تاهو يمتلك سعة تبريد هائلة لتغطية مقصورة عائلية ضخمة بمكيفين أمامي وخلفي. في موديلات 2015-2020، يعتبر شروخ رديتر المكيف عند نقاط التثبيت من أشهر المشاكل التي نقوم بإصلاحها في أوتو سيف.',
    acSystemOverviewEn:
      'Tahoe dual AC offers massive cooling capacity. On 2015-2020 models, condenser bracket cracks are a frequent cause of gradual freon loss.',
    commonAcIssuesAr: [
      'شرخ رديتر المكيف الأمامي عند لحام الزاوية العلوية',
      'تسريب مواسير المكيف الخلفي جهة الكفر الخلفي الأيمن',
      'تلف كلتش كمبروسر GM',
    ],
    commonAcIssuesEn: [
      'Condenser crack near upper bracket weld',
      'Rear AC refrigerant lines rubbing near right rear wheel well',
      'Compressor clutch failure',
    ],
    faqs: [
      {
        questionAr: 'كم فريون تاهو مكيفين؟',
        questionEn: 'Tahoe dual AC freon capacity?',
        answerAr: 'موديلات 2015-2020 تاخذ 1020 جرام فريون R134a، وموديلات 2021+ تاخذ 980 جرام R1234yf.',
        answerEn: '2015-2020 takes 1020g R134a; 2021+ takes 980g R1234yf.',
      },
    ],
  },
  {
    brandSlug: 'gmc',
    brandNameAr: 'جي إم سي',
    brandNameEn: 'GMC',
    modelSlug: 'yukon',
    modelNameAr: 'يوكن',
    modelNameEn: 'Yukon',
    category: 'suv',
    defaultGeneration: {
      years: '2021 - 2024',
      refrigerantType: 'R1234yf',
      capacityGrams: 800,
      capacityGramsDualAc: 980,
      toleranceGrams: 30,
      oilType: 'PAG 46 YF',
      oilCapacityMl: 220,
      lowPressurePsiSummer: '35 - 45 PSI',
      highPressurePsiSummer: '230 - 285 PSI',
    },
    generations: [
      {
        years: '2021 - 2024',
        refrigerantType: 'R1234yf',
        capacityGrams: 800,
        capacityGramsDualAc: 980,
        toleranceGrams: 30,
        oilType: 'PAG 46 YF',
        oilCapacityMl: 220,
        lowPressurePsiSummer: '35 - 45 PSI',
        highPressurePsiSummer: '230 - 285 PSI',
      },
      {
        years: '2015 - 2020',
        refrigerantType: 'R134a',
        capacityGrams: 820,
        capacityGramsDualAc: 1020,
        toleranceGrams: 40,
        oilType: 'PAG 46',
        oilCapacityMl: 240,
        lowPressurePsiSummer: '35 - 45 PSI',
        highPressurePsiSummer: '225 - 275 PSI',
      },
      {
        years: '2007 - 2014',
        refrigerantType: 'R134a',
        capacityGrams: 850,
        capacityGramsDualAc: 1100,
        toleranceGrams: 50,
        oilType: 'PAG 46',
        oilCapacityMl: 260,
        lowPressurePsiSummer: '35 - 45 PSI',
        highPressurePsiSummer: '220 - 270 PSI',
      },
    ],
    acSystemOverviewAr:
      'نظام يوكن مطابق للتاهو بسعة تكييف مزدوجة 980 إلى 1020 جرام. تتوفر لدينا أجهزة كشف تسريب ليزر مخصصة لكشف شروخ رديتر اليوكن الدقيقة بدون فك.',
    acSystemOverviewEn:
      'Yukon shares GM dual-AC architecture requiring 980g - 1020g. Precision laser leak checks pinpoint hairline condenser cracks instantly.',
    commonAcIssuesAr: ['شرخ رديتر المكيف الأصلي', 'تسريب خط التكييف الخلفي'],
    commonAcIssuesEn: ['OEM condenser stress fracture', 'Rear line joint seal failure'],
    faqs: [
      {
        questionAr: 'كم فريون يوكن مكيفين؟',
        questionEn: 'Yukon dual AC freon capacity?',
        answerAr: 'ياخذ اليوكن مكيفين حوالي 1020 جرام فريون R134a لموديلات 2015-2020.',
        answerEn: 'Yukon dual AC takes approx 1020g R134a on 2015-2020 models.',
      },
    ],
  },

  // ─── FORD ────────────────────────────────────────────────────────────
  {
    brandSlug: 'ford',
    brandNameAr: 'فورد',
    brandNameEn: 'Ford',
    modelSlug: 'taurus',
    modelNameAr: 'تورس',
    modelNameEn: 'Taurus',
    category: 'sedan',
    defaultGeneration: {
      years: '2020 - 2024',
      refrigerantType: 'R134a',
      capacityGrams: 520,
      toleranceGrams: 25,
      oilType: 'Motorcraft PAG 46 (YN-35)',
      oilCapacityMl: 120,
      lowPressurePsiSummer: '30 - 38 PSI',
      highPressurePsiSummer: '220 - 260 PSI',
    },
    generations: [
      {
        years: '2020 - 2024',
        refrigerantType: 'R134a',
        capacityGrams: 520,
        toleranceGrams: 25,
        oilType: 'Motorcraft PAG 46 (YN-35)',
        oilCapacityMl: 120,
        lowPressurePsiSummer: '30 - 38 PSI',
        highPressurePsiSummer: '220 - 260 PSI',
      },
      {
        years: '2013 - 2019',
        refrigerantType: 'R134a',
        capacityGrams: 570,
        toleranceGrams: 30,
        oilType: 'Motorcraft PAG 46 (YN-35)',
        oilCapacityMl: 140,
        lowPressurePsiSummer: '32 - 40 PSI',
        highPressurePsiSummer: '215 - 255 PSI',
      },
    ],
    acSystemOverviewAr:
      'فورد تورس من أكثر سيارات السيدان شعبية في السعودية، تكييفها بارد جداً ولكنها تحتاج صيانة دورية لبوابات الخلط (Blend Door Actuators) التي تسبب اختلاف الحرارة بين الراكب والسائق.',
    acSystemOverviewEn:
      'Ford Taurus features powerful AC. Blend door actuator wear is a common cause of passenger/driver temperature splits.',
    commonAcIssuesAr: ['تلف دينامو بوابة الخلط (Blend Door)', 'تسريب من رديتر المكيف بسبب الحصى'],
    commonAcIssuesEn: ['Blend door actuator clicking/failure', 'Condenser gravel puncture'],
    faqs: [
      {
        questionAr: 'كمية فريون فورد تورس؟',
        questionEn: 'Ford Taurus freon capacity?',
        answerAr: 'تاخذ تورس 2020+ حوالي 520 جرام، وموديلات 2013-2019 تاخذ 570 جرام.',
        answerEn: '2020+ Taurus takes 520g; 2013-2019 takes 570g.',
      },
    ],
  },
  {
    brandSlug: 'ford',
    brandNameAr: 'فورد',
    brandNameEn: 'Ford',
    modelSlug: 'expedition',
    modelNameAr: 'اكسبدشن',
    modelNameEn: 'Expedition',
    category: 'suv',
    defaultGeneration: {
      years: '2018 - 2024',
      refrigerantType: 'R1234yf',
      capacityGrams: 850,
      capacityGramsDualAc: 1050,
      toleranceGrams: 35,
      oilType: 'Motorcraft PAG 46 YF',
      oilCapacityMl: 220,
      lowPressurePsiSummer: '35 - 45 PSI',
      highPressurePsiSummer: '225 - 275 PSI',
    },
    generations: [
      {
        years: '2018 - 2024',
        refrigerantType: 'R1234yf',
        capacityGrams: 850,
        capacityGramsDualAc: 1050,
        toleranceGrams: 35,
        oilType: 'Motorcraft PAG 46 YF',
        oilCapacityMl: 220,
        lowPressurePsiSummer: '35 - 45 PSI',
        highPressurePsiSummer: '225 - 275 PSI',
      },
      {
        years: '2007 - 2017',
        refrigerantType: 'R134a',
        capacityGrams: 900,
        capacityGramsDualAc: 1180,
        toleranceGrams: 50,
        oilType: 'Motorcraft PAG 46 (YN-35)',
        oilCapacityMl: 260,
        lowPressurePsiSummer: '35 - 45 PSI',
        highPressurePsiSummer: '220 - 270 PSI',
      },
    ],
    acSystemOverviewAr: 'اكسبدشن بمكيف مزدوج يتطلب 1050 إلى 1180 جرام لتبريد 3 صفوف مقاعد بكفاءة تامة.',
    acSystemOverviewEn: 'Expedition dual AC demands 1050g - 1180g to cool 3 rows thoroughly in GCC heat.',
    commonAcIssuesAr: ['تسريب خط التكييف الخلفي', 'تلف مروحة الرديتر المزدوجة'],
    commonAcIssuesEn: ['Rear line expansion valve leak', 'Dual radiator fan relay issue'],
    faqs: [
      {
        questionAr: 'كم فريون فورد اكسبدشن مكيفين؟',
        questionEn: 'Ford Expedition dual AC freon capacity?',
        answerAr: 'ياخذ الاكسبدشن مكيفين 1050 جرام (موديل 2018+) أو 1180 جرام (موديلات سابقة).',
        answerEn: 'Expedition dual AC takes 1050g (2018+) or 1180g (earlier).',
      },
    ],
  },

  // ─── LEXUS ───────────────────────────────────────────────────────────
  {
    brandSlug: 'lexus',
    brandNameAr: 'لكزس',
    brandNameEn: 'Lexus',
    modelSlug: 'es',
    modelNameAr: 'ES 350 / ES 250',
    modelNameEn: 'ES 350 / ES 250',
    category: 'luxury',
    defaultGeneration: {
      years: '2019 - 2024',
      refrigerantType: 'R134a',
      capacityGrams: 520,
      toleranceGrams: 25,
      oilType: 'Denso ND-OIL 8 (PAG 46)',
      oilCapacityMl: 110,
      lowPressurePsiSummer: '30 - 38 PSI',
      highPressurePsiSummer: '220 - 260 PSI',
      notesAr: 'فئات الهايبرد ES300h تستخدم زيت ND-OIL 11 العازل للكهرباء.',
      notesEn: 'ES300h Hybrid models strictly use non-conductive ND-OIL 11.',
    },
    generations: [
      {
        years: '2019 - 2024',
        refrigerantType: 'R134a',
        capacityGrams: 520,
        toleranceGrams: 25,
        oilType: 'Denso ND-OIL 8 (PAG 46)',
        oilCapacityMl: 110,
        lowPressurePsiSummer: '30 - 38 PSI',
        highPressurePsiSummer: '220 - 260 PSI',
      },
      {
        years: '2013 - 2018',
        refrigerantType: 'R134a',
        capacityGrams: 550,
        toleranceGrams: 30,
        oilType: 'Denso ND-OIL 8',
        oilCapacityMl: 130,
        lowPressurePsiSummer: '32 - 40 PSI',
        highPressurePsiSummer: '215 - 250 PSI',
      },
    ],
    acSystemOverviewAr:
      'نظام تكييف لكزس ES فائق الهدوء ويعتمد على حساسات نقاء الهواء وتقنية Nanoe لتنقية الجو. يتطلب فريون عالي النقاوة لحماية الصمامات الدقيقة.',
    acSystemOverviewEn:
      'Lexus ES features ultra-quiet climate control with air purification. High-purity refrigerant is critical for micro-valves.',
    commonAcIssuesAr: ['انسداد فلتر الكربون المنشط', 'تلف صمام التحكم الإلكتروني للكمبروسر'],
    commonAcIssuesEn: ['Activated charcoal cabin filter clogging', 'Compressor electronic control valve wear'],
    faqs: [
      {
        questionAr: 'كم فريون لكزس ES 350؟',
        questionEn: 'Lexus ES 350 freon capacity?',
        answerAr: 'تاخذ لكزس ES 350 حوالي 520 إلى 550 جرام فريون R134a أصلي.',
        answerEn: 'Lexus ES 350 requires 520g to 550g of original R134a.',
      },
    ],
  },
  {
    brandSlug: 'lexus',
    brandNameAr: 'لكزس',
    brandNameEn: 'Lexus',
    modelSlug: 'lx',
    modelNameAr: 'LX 570 / LX 600',
    modelNameEn: 'LX 570 / LX 600',
    category: 'luxury',
    defaultGeneration: {
      years: '2022 - 2024 (LX 600)',
      refrigerantType: 'R1234yf',
      capacityGrams: 750,
      capacityGramsDualAc: 980,
      toleranceGrams: 30,
      oilType: 'ND-OIL 12 / PAG 46 YF',
      oilCapacityMl: 190,
      lowPressurePsiSummer: '32 - 42 PSI',
      highPressurePsiSummer: '230 - 280 PSI',
    },
    generations: [
      {
        years: '2022 - 2024 (LX 600)',
        refrigerantType: 'R1234yf',
        capacityGrams: 750,
        capacityGramsDualAc: 980,
        toleranceGrams: 30,
        oilType: 'ND-OIL 12 / PAG 46 YF',
        oilCapacityMl: 190,
        lowPressurePsiSummer: '32 - 42 PSI',
        highPressurePsiSummer: '230 - 280 PSI',
      },
      {
        years: '2008 - 2021 (LX 570)',
        refrigerantType: 'R134a',
        capacityGrams: 750,
        capacityGramsDualAc: 980,
        toleranceGrams: 40,
        oilType: 'Denso ND-OIL 8',
        oilCapacityMl: 210,
        lowPressurePsiSummer: '35 - 45 PSI',
        highPressurePsiSummer: '225 - 275 PSI',
      },
    ],
    acSystemOverviewAr:
      'لكزس LX570 و LX600 مزودة بأحدث أنظمة التكييف الرباعي (4-Zone Climate Concierge) مع مكيفين وثلاجة، بسعة 980 جرام.',
    acSystemOverviewEn:
      'Lexus LX features 4-zone Climate Concierge with dual evaporators and coolbox requiring 980g.',
    commonAcIssuesAr: ['تسريب خطوط التكييف الخلفية', 'تلف حساسات الأشعة فوق البنفسجية في الطبلون'],
    commonAcIssuesEn: ['Rear climate line O-ring leak', 'Sunload sensor calibration drift'],
    faqs: [
      {
        questionAr: 'كمية فريون لكزس جيب LX570؟',
        questionEn: 'Lexus LX 570 freon capacity?',
        answerAr: 'ياخذ جيب لكزس LX570 بمكيفين وثلاجة 980 جرام فريون R134a.',
        answerEn: 'Lexus LX 570 with dual AC and coolbox takes 980g R134a.',
      },
    ],
  },

  // ─── KIA ─────────────────────────────────────────────────────────────
  {
    brandSlug: 'kia',
    brandNameAr: 'كيا',
    brandNameEn: 'Kia',
    modelSlug: 'optima',
    modelNameAr: 'اوبتيما / K5',
    modelNameEn: 'Optima / K5',
    category: 'sedan',
    defaultGeneration: {
      years: '2021 - 2024 (K5)',
      refrigerantType: 'R134a',
      capacityGrams: 500,
      toleranceGrams: 25,
      oilType: 'PAG 46',
      oilCapacityMl: 110,
      lowPressurePsiSummer: '30 - 38 PSI',
      highPressurePsiSummer: '215 - 260 PSI',
    },
    generations: [
      {
        years: '2021 - 2024 (K5)',
        refrigerantType: 'R134a',
        capacityGrams: 500,
        toleranceGrams: 25,
        oilType: 'PAG 46',
        oilCapacityMl: 110,
        lowPressurePsiSummer: '30 - 38 PSI',
        highPressurePsiSummer: '215 - 260 PSI',
      },
      {
        years: '2016 - 2020',
        refrigerantType: 'R134a',
        capacityGrams: 550,
        toleranceGrams: 25,
        oilType: 'PAG 46',
        oilCapacityMl: 130,
        lowPressurePsiSummer: '32 - 40 PSI',
        highPressurePsiSummer: '215 - 255 PSI',
      },
    ],
    acSystemOverviewAr: 'كيا K5 تعتمد على كمبروسر بلف إلكتروني يتطلب 500 جرام فريون لتحقيق التبريد الفوري.',
    acSystemOverviewEn: 'Kia K5 uses an electronic valve compressor requiring 500g for immediate cooling.',
    commonAcIssuesAr: ['تلف بلف التحكم الإلكتروني', 'تسريب رديتر المكيف'],
    commonAcIssuesEn: ['Electronic control valve failure', 'Condenser face pinhole'],
    faqs: [
      {
        questionAr: 'كم فريون كيا K5؟',
        questionEn: 'Kia K5 freon capacity?',
        answerAr: 'تاخذ كيا K5 الحديثة 500 جرام فريون R134a.',
        answerEn: 'Modern Kia K5 takes 500g of R134a.',
      },
    ],
  },
  {
    brandSlug: 'kia',
    brandNameAr: 'كيا',
    brandNameEn: 'Kia',
    modelSlug: 'sportage',
    modelNameAr: 'سبورتاج',
    modelNameEn: 'Sportage',
    category: 'suv',
    defaultGeneration: {
      years: '2022 - 2024',
      refrigerantType: 'R134a',
      capacityGrams: 550,
      toleranceGrams: 25,
      oilType: 'PAG 46',
      oilCapacityMl: 130,
      lowPressurePsiSummer: '30 - 38 PSI',
      highPressurePsiSummer: '220 - 265 PSI',
    },
    generations: [
      {
        years: '2022 - 2024',
        refrigerantType: 'R134a',
        capacityGrams: 550,
        toleranceGrams: 25,
        oilType: 'PAG 46',
        oilCapacityMl: 130,
        lowPressurePsiSummer: '30 - 38 PSI',
        highPressurePsiSummer: '220 - 265 PSI',
      },
      {
        years: '2016 - 2021',
        refrigerantType: 'R134a',
        capacityGrams: 570,
        toleranceGrams: 25,
        oilType: 'PAG 46',
        oilCapacityMl: 140,
        lowPressurePsiSummer: '32 - 40 PSI',
        highPressurePsiSummer: '215 - 260 PSI',
      },
    ],
    acSystemOverviewAr: 'كيا سبورتاج مزودة بضاغط عالي الكفاءة، سعة الفريون 550 جرام.',
    acSystemOverviewEn: 'Kia Sportage features high-efficiency cooling taking 550g of R134a.',
    commonAcIssuesAr: ['تلف بلف الكمبروسر', 'انسداد فلتر المكيف'],
    commonAcIssuesEn: ['Control valve malfunction', 'Clogged cabin air filter'],
    faqs: [
      {
        questionAr: 'كم فريون كيا سبورتاج؟',
        questionEn: 'Kia Sportage freon capacity?',
        answerAr: 'تاخذ كيا سبورتاج 550 جرام فريون R134a.',
        answerEn: 'Kia Sportage takes 550g of R134a.',
      },
    ],
  },

  // ─── CHINESE CARS (MASSIVE SEARCH VOLUME IN KSA) ──────────────────────
  {
    brandSlug: 'geely',
    brandNameAr: 'جيلي',
    brandNameEn: 'Geely',
    modelSlug: 'coolray',
    modelNameAr: 'كولراي',
    modelNameEn: 'Coolray',
    category: 'suv',
    defaultGeneration: {
      years: '2020 - 2024',
      refrigerantType: 'R134a',
      capacityGrams: 480,
      toleranceGrams: 25,
      oilType: 'PAG 46',
      oilCapacityMl: 110,
      lowPressurePsiSummer: '30 - 38 PSI',
      highPressurePsiSummer: '220 - 260 PSI',
      notesAr: 'تحتاج كمية دقيقة 480 جرام، وتعبئة الفريون التجاري الرخيص تتلف حساسات المكيف الحساسة.',
      notesEn: 'Requires exact 480g. Cheap non-virgin gas damages fine digital sensors.',
    },
    generations: [
      {
        years: '2020 - 2024',
        refrigerantType: 'R134a',
        capacityGrams: 480,
        toleranceGrams: 25,
        oilType: 'PAG 46',
        oilCapacityMl: 110,
        lowPressurePsiSummer: '30 - 38 PSI',
        highPressurePsiSummer: '220 - 260 PSI',
      },
    ],
    acSystemOverviewAr:
      'شهدت سيارات جيلي كولراي انتشاراً هائلاً في المملكة. نظام التكييف إلكتروني بالكامل ومزود بنظام تنقية CN95. سعة الفريون 480 جرام مع زيت PAG 46.',
    acSystemOverviewEn:
      'Geely Coolray has seen massive growth in KSA. It employs a fully digital HVAC system with CN95 cabin filter, requiring 480g R134a.',
    commonAcIssuesAr: ['انسداد فلتر CN95 بالأتربة الدقيقة', 'توقف التبريد في الزحام الشديد عند استخدام فريون مقلد'],
    commonAcIssuesEn: ['CN95 fine filter dust blockage', 'Intermittent idle cooling cut-off with counterfeit gas'],
    faqs: [
      {
        questionAr: 'كم فريون جيلي كولراي؟',
        questionEn: 'Geely Coolray freon capacity?',
        answerAr: 'تاخذ جيلي كولراي 480 جرام فريون R134a.',
        answerEn: 'Geely Coolray takes 480g of R134a.',
      },
    ],
  },
  {
    brandSlug: 'changan',
    brandNameAr: 'شانجان',
    brandNameEn: 'Changan',
    modelSlug: 'cs95',
    modelNameAr: 'CS95',
    modelNameEn: 'CS95',
    category: 'suv',
    defaultGeneration: {
      years: '2019 - 2024',
      refrigerantType: 'R134a',
      capacityGrams: 750,
      capacityGramsDualAc: 920,
      toleranceGrams: 30,
      oilType: 'PAG 46',
      oilCapacityMl: 180,
      lowPressurePsiSummer: '32 - 42 PSI',
      highPressurePsiSummer: '225 - 275 PSI',
    },
    generations: [
      {
        years: '2019 - 2024',
        refrigerantType: 'R134a',
        capacityGrams: 750,
        capacityGramsDualAc: 920,
        toleranceGrams: 30,
        oilType: 'PAG 46',
        oilCapacityMl: 180,
        lowPressurePsiSummer: '32 - 42 PSI',
        highPressurePsiSummer: '225 - 275 PSI',
      },
    ],
    acSystemOverviewAr:
      'شانجان CS95 سيارة عائلية كبيرة بمكيفين وثلاثة صفوف مقاعد، تتطلب 920 جرام فريون R134a لتغطية كافة فتحات التهوية السقفية.',
    acSystemOverviewEn:
      'Changan CS95 7-seater SUV features dual AC taking 920g R134a to feed roof vents across all 3 rows.',
    commonAcIssuesAr: ['تسريب من حساس ضغط الفريون', 'ضعف التبريد الخلفي عند نقص 100 جرام فريون'],
    commonAcIssuesEn: ['Pressure transducer seal leak', 'Rear cooling drops noticeably if 100g low'],
    faqs: [
      {
        questionAr: 'كمية فريون شانجان CS95 مكيفين؟',
        questionEn: 'Changan CS95 dual AC freon capacity?',
        answerAr: 'تاخذ شانجان CS95 بمكيفين 920 جرام فريون R134a.',
        answerEn: 'Changan CS95 dual AC takes 920g of R134a.',
      },
    ],
  },
  {
    brandSlug: 'mg',
    brandNameAr: 'إم جي',
    brandNameEn: 'MG',
    modelSlug: 'mg6',
    modelNameAr: 'MG 6 / MG GT',
    modelNameEn: 'MG 6 / MG GT',
    category: 'sedan',
    defaultGeneration: {
      years: '2019 - 2024',
      refrigerantType: 'R134a',
      capacityGrams: 470,
      toleranceGrams: 25,
      oilType: 'PAG 46',
      oilCapacityMl: 100,
      lowPressurePsiSummer: '30 - 38 PSI',
      highPressurePsiSummer: '220 - 260 PSI',
    },
    generations: [
      {
        years: '2019 - 2024',
        refrigerantType: 'R134a',
        capacityGrams: 470,
        toleranceGrams: 25,
        oilType: 'PAG 46',
        oilCapacityMl: 100,
        lowPressurePsiSummer: '30 - 38 PSI',
        highPressurePsiSummer: '220 - 260 PSI',
      },
    ],
    acSystemOverviewAr: 'سيارات MG6 و MG GT تحتاج 470 جرام فريون R134a. حساسة جداً لدرجة لزوجة زيت الكمبروسر.',
    acSystemOverviewEn: 'MG 6 and MG GT require 470g R134a, sensitive to compressor oil viscosity.',
    commonAcIssuesAr: ['تلف بلف التحكم', 'انسداد فلتر المكيف الداخلي'],
    commonAcIssuesEn: ['Control valve wear', 'Cabin filter restriction'],
    faqs: [
      {
        questionAr: 'كم فريون سيارة MG؟',
        questionEn: 'How much freon does MG take?',
        answerAr: 'تاخذ سيارة MG6 و MG GT ما يعادل 470 جرام فريون R134a.',
        answerEn: 'MG 6 and MG GT take 470g of R134a.',
      },
    ],
  },
  {
    brandSlug: 'mazda',
    brandNameAr: 'مازدا',
    brandNameEn: 'Mazda',
    modelSlug: 'mazda6',
    modelNameAr: 'مازدا 6',
    modelNameEn: 'Mazda 6',
    category: 'sedan',
    defaultGeneration: {
      years: '2014 - 2024',
      refrigerantType: 'R134a',
      capacityGrams: 490,
      toleranceGrams: 25,
      oilType: 'Mazda ATM01 / PAG 46',
      oilCapacityMl: 110,
      lowPressurePsiSummer: '30 - 38 PSI',
      highPressurePsiSummer: '220 - 260 PSI',
    },
    generations: [
      {
        years: '2014 - 2024',
        refrigerantType: 'R134a',
        capacityGrams: 490,
        toleranceGrams: 25,
        oilType: 'Mazda ATM01 / PAG 46',
        oilCapacityMl: 110,
        lowPressurePsiSummer: '30 - 38 PSI',
        highPressurePsiSummer: '220 - 260 PSI',
      },
    ],
    acSystemOverviewAr: 'مازدا 6 تتميز بتبريد عالي الكفاءة ومروحة سحب قوية. سعة الفريون 490 جرام بدقة.',
    acSystemOverviewEn: 'Mazda 6 features high-efficiency cooling and powerful condenser fan, taking 490g.',
    commonAcIssuesAr: ['تلف بلف التحكم الإلكتروني', 'تسريب رديتر المكيف'],
    commonAcIssuesEn: ['Electronic control valve failure', 'Condenser face leak'],
    faqs: [
      {
        questionAr: 'كم فريون مازدا 6؟',
        questionEn: 'Mazda 6 freon capacity?',
        answerAr: 'تاخذ مازدا 6 حوالي 490 جرام فريون R134a.',
        answerEn: 'Mazda 6 takes 490g of R134a.',
      },
    ],
  },
  {
    brandSlug: 'honda',
    brandNameAr: 'هوندا',
    brandNameEn: 'Honda',
    modelSlug: 'accord',
    modelNameAr: 'اكورد',
    modelNameEn: 'Accord',
    category: 'sedan',
    defaultGeneration: {
      years: '2018 - 2024',
      refrigerantType: 'R1234yf',
      capacityGrams: 430,
      toleranceGrams: 20,
      oilType: 'PAG 46 YF / Denso ND-12',
      oilCapacityMl: 95,
      lowPressurePsiSummer: '30 - 38 PSI',
      highPressurePsiSummer: '220 - 265 PSI',
      notesAr: 'موديلات 2018 فما فوق في الخليج تحولت تدريجياً لغاز R1234yf أو R134a حسب بلد الاستيراد.',
      notesEn: '2018+ models use R1234yf (or R134a depending on regional VIN spec).',
    },
    generations: [
      {
        years: '2018 - 2024',
        refrigerantType: 'R1234yf',
        capacityGrams: 430,
        toleranceGrams: 20,
        oilType: 'PAG 46 YF / Denso ND-12',
        oilCapacityMl: 95,
        lowPressurePsiSummer: '30 - 38 PSI',
        highPressurePsiSummer: '220 - 265 PSI',
      },
      {
        years: '2013 - 2017',
        refrigerantType: 'R134a',
        capacityGrams: 470,
        toleranceGrams: 25,
        oilType: 'Honda PAG (SP-10)',
        oilCapacityMl: 120,
        lowPressurePsiSummer: '30 - 38 PSI',
        highPressurePsiSummer: '215 - 255 PSI',
      },
    ],
    acSystemOverviewAr:
      'هوندا اكورد تمتلك نظام تكييف متطور وحساس. يلزم التحقق دائماً من ملصق الكبوت لمعرفة هل السيارة R134a أو R1234yf لتجنب خلط الغاز.',
    acSystemOverviewEn:
      'Honda Accord AC requires checking the under-hood sticker to verify whether R134a or R1234yf is specified.',
    commonAcIssuesAr: ['تسريب من رديتر المكيف الأمامي (استدعاء شهير لهوندا)', 'تلف ريليه كلتش المكيف (AC Clutch Relay)'],
    commonAcIssuesEn: ['Condenser pinhole leak (well-known Honda recall/warranty)', 'AC clutch relay sticking'],
    faqs: [
      {
        questionAr: 'كم فريون هوندا اكورد؟',
        questionEn: 'Honda Accord freon capacity?',
        answerAr: 'تاخذ اكورد 2018+ حوالي 430 جرام فريون، وموديلات 2013-2017 تاخذ 470 جرام.',
        answerEn: '2018+ Accord takes 430g; 2013-2017 takes 470g.',
      },
    ],
  },
];

// Helper functions for programmatic querying
export function getAllFreonSpecs(): FreonVehicleSpec[] {
  return freonSpecs;
}

export function getFreonSpecsByBrand(brandSlug: string): FreonVehicleSpec[] {
  return freonSpecs.filter((spec) => spec.brandSlug.toLowerCase() === brandSlug.toLowerCase());
}

export function getFreonSpec(brandSlug: string, modelSlug: string): FreonVehicleSpec | undefined {
  return freonSpecs.find(
    (spec) =>
      spec.brandSlug.toLowerCase() === brandSlug.toLowerCase() &&
      spec.modelSlug.toLowerCase() === modelSlug.toLowerCase()
  );
}

export function getAllFreonBrands(): { brandSlug: string; brandNameAr: string; brandNameEn: string; count: number }[] {
  const brandMap = new Map<string, { brandNameAr: string; brandNameEn: string; count: number }>();

  for (const spec of freonSpecs) {
    const existing = brandMap.get(spec.brandSlug);
    if (existing) {
      existing.count += 1;
    } else {
      brandMap.set(spec.brandSlug, {
        brandNameAr: spec.brandNameAr,
        brandNameEn: spec.brandNameEn,
        count: 1,
      });
    }
  }

  return Array.from(brandMap.entries()).map(([brandSlug, val]) => ({
    brandSlug,
    brandNameAr: val.brandNameAr,
    brandNameEn: val.brandNameEn,
    count: val.count,
  }));
}

export interface LocalizedFreonGenerationSpec {
  years: string;
  refrigerantType: 'R134a' | 'R1234yf';
  capacityGrams: number;
  capacityGramsDualAc?: number;
  toleranceGrams: number;
  oilType: string;
  oilCapacityMl: number;
  lowPressurePsiSummer: string;
  highPressurePsiSummer: string;
  notes?: string;
}

export interface LocalizedFreonVehicleSpec {
  brandSlug: string;
  brandName: string;
  modelSlug: string;
  modelName: string;
  category: 'sedan' | 'suv' | 'truck' | 'luxury';
  generations: LocalizedFreonGenerationSpec[];
}

export function getLocalizedFreonSpecs(lang: 'ar' | 'en'): LocalizedFreonVehicleSpec[] {
  const isAr = lang === 'ar';

  return freonSpecs.map((spec) => ({
    brandSlug: spec.brandSlug,
    brandName: isAr ? spec.brandNameAr : spec.brandNameEn,
    modelSlug: spec.modelSlug,
    modelName: isAr ? spec.modelNameAr : spec.modelNameEn,
    category: spec.category,
    generations: spec.generations.map((gen) => {
      const notes = isAr ? gen.notesAr : gen.notesEn;
      const localizedGen: LocalizedFreonGenerationSpec = {
        years: gen.years,
        refrigerantType: gen.refrigerantType,
        capacityGrams: gen.capacityGrams,
        toleranceGrams: gen.toleranceGrams,
        oilType: gen.oilType,
        oilCapacityMl: gen.oilCapacityMl,
        lowPressurePsiSummer: gen.lowPressurePsiSummer,
        highPressurePsiSummer: gen.highPressurePsiSummer,
      };
      if (gen.capacityGramsDualAc !== undefined) {
        localizedGen.capacityGramsDualAc = gen.capacityGramsDualAc;
      }
      if (notes !== undefined) {
        localizedGen.notes = notes;
      }
      return localizedGen;
    }),
  }));
}
