import type { Language } from '../lib/i18n';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface CanonicalGuaranteePolicy {
  badge: string;
  title: string;
  shortBullet: string;
  widgetBadge: string;
  summary: string;
  faqAnswer: string;
  priceMatchStepTitle: string;
  priceMatchStepBody: string;
  highlights: string[];
  warrantyCoverage: {
    label: string;
    detail: string;
  }[];
  verificationNote: string;
}

export interface DiagnosticWorkflowStage {
  step: string;
  title: string;
  duration: string;
  summary: string;
  technicalChecks: string[];
}

export interface EquipmentSpec {
  name: string;
  category: string;
  purpose: string;
  standard: string;
}

export interface HeatLoadPrinciple {
  title: string;
  metric: string;
  explanation: string;
}

export interface TurnaroundEstimate {
  service: string;
  typicalDuration: string;
  sameDayEligible: string;
  notes: string;
}

export interface TroubleshootingSection {
  eyebrow: string;
  title: string;
  intro: string;
  items: {
    heading: string;
    badge: string;
    summary: string;
    checks: string[];
  }[];
}

export type ServiceLinkContext =
  | 'about'
  | 'workshop'
  | 'contact'
  | 'tools'
  | 'diagnostic'
  | 'calculator';

export interface ContextualLinksGroup {
  eyebrow: string;
  title: string;
  intro: string;
  links: {
    path: '/services/riyadh' | '/pricing' | '/contact';
    label: string;
    description: string;
    cta: string;
  }[];
}

export interface WorkshopAuthorityLocale {
  guarantee: CanonicalGuaranteePolicy;
  workflowMeta: {
    eyebrow: string;
    title: string;
    description: string;
  };
  diagnosticStages: DiagnosticWorkflowStage[];
  equipmentMeta: {
    eyebrow: string;
    title: string;
    description: string;
  };
  equipmentSpecs: EquipmentSpec[];
  heatLoadMeta: {
    eyebrow: string;
    title: string;
    description: string;
  };
  heatLoadPrinciples: HeatLoadPrinciple[];
  turnaroundMeta: {
    eyebrow: string;
    title: string;
    description: string;
    tableHeaders: {
      service: string;
      duration: string;
      sameDay: string;
      notes: string;
    };
  };
  turnaroundTimelines: TurnaroundEstimate[];
  guides: {
    fuseLeak: TroubleshootingSection;
    costDuration: TroubleshootingSection;
  };
  contextualLinks: Record<ServiceLinkContext, ContextualLinksGroup>;
}

export const WORKSHOP_AUTHORITY: Record<Language, WorkshopAuthorityLocale> = {
  ar: {
    guarantee: {
      badge: 'سياسة الضمان ومطابقة السعر الموحدة',
      title: 'ضمان شفاف على الإصلاح ومطابقة السعر لقطع الغيار',
      shortBullet:
        'مقارنة أسعار قطع الغيار بين موردين معتمدين مع مطابقة أي عرض مكتوب أقل لنفس القطعة الأصلية قبل التركيب',
      widgetBadge: 'مطابقة السعر الموثّقة قبل التركيب + ضمان مكتوب في الرياض',
      summary:
        'نقارن أسعار قطع غيار التكييف بين عدة موردين معتمدين في الرياض قبل البدء بالعمل. إذا قدّمت عرضاً مكتوباً أقل من مورد موثوق لنفس رقم القطعة وبنفس الدرجة (أصلي وكالة أو OEM مطابق) قبل اعتماد التركيب، نطابق السعر مباشرة في الفاتورة، مع ضمان مكتوب على جودة العمل والقطع المستبدلة.',
      faqAnswer:
        'نقارن أسعار قطع الغيار من عدة موردين معتمدين في الرياض لنفس رقم القطعة ونشاركك التسعيرة بوضوح قبل التركيب. إذا وجدت عرضاً مكتوباً أقل من مورد موثوق لنفس القطعة وبنفس الجودة الأصلية، نطابق ذلك السعر مباشرة قبل تنفيذ الإصلاح.',
      priceMatchStepTitle: 'مطابقة السعر قبل التركيب',
      priceMatchStepBody:
        'عند وجود عرض مكتوب أقل لنفس رقم القطعة ومن مورد معتمد بنفس الدرجة، نطابق السعر في عرضك المعتمد قبل البدء بالإصلاح.',
      highlights: [
        'مقارنة شفافة بين موردين معتمدين لنفس رقم القطعة قبل الشراء',
        'مطابقة أي عرض سعر مكتوب أقل لنفس القطعة الأصلية أو الـ OEM قبل التركيب',
        'ضمان مكتوب على أجور العمل وجودة التركيب وعدم وجود تسريب بعد الفحص',
        'إعادة فحص مجانية للضغط والتهريب في حال استمرار ضعف التبريد ضمن فترة الضمان',
      ],
      warrantyCoverage: [
        {
          label: 'تعبئة الفريون وكشف التهريب',
          detail: 'ضمان ثبات الشحنة وخلو نقاط الإصلاح من التسريب لمدة 30 يوماً بعد الفحص بالنيتروجين والليزر.',
        },
        {
          label: 'تغيير الكمبروسر والرديتر والثلاجة',
          detail: 'ضمان مكتوب على أجور التركيب والتشغيل لمدة 6 أشهر (يشترط غسيل الدورة عند تلف الكمبروسر القديم).',
        },
        {
          label: 'قطع الغيار الموردة عبر الورشة',
          detail: 'تغطية ضمان الوكيل أو المورد المعتمد حسب نوع القطعة مع توثيق رقم القطعة والفاتورة الرسمية.',
        },
      ],
      verificationNote:
        'تُوضح تفاصيل القطع وأجرة العمل ومدة الضمان كتابياً بعد الفحص الفني وقبل البدء بأي إصلاح، دون أي رسوم مخفية.',
    },
    workflowMeta: {
      eyebrow: 'معايير الفحص الهندسي في الرياض',
      title: 'مراحل تشخيص وإصلاح مكيف السيارة في ورشة أوتو سيف',
      description:
        'نتبع تسلسلاً فنياً ثابتاً يبدأ بفحص الضغط والكهرباء قبل فك أي قطعة، لضمان تحديد السبب الحقيقي وتجنب تغيير كمبروسر أو ثلاجة بدون داعٍ.',
    },
    diagnosticStages: [
      {
        step: '01',
        title: 'قياس ضغط الدورة وحرارة الفتحات عند الاستلام',
        duration: '10 - 15 دقيقة',
        summary:
          'قراءة ضغط الخط المنخفض (Low Side) والخط العالي (High Side) على سرعة الوقوف 800 RPM وعند 2000 RPM، مع قياس حرارة الهواء الخارج من الفتحات بحساس رقمي.',
        technicalChecks: [
          'مقارنة قراءات الضغط مع درجة حرارة الجو الخارجي في الرياض (40 إلى 50 درجة مئوية)',
          'فحص كفاءة مراوح التبريد الأمامية وسلامة زعانف الرديتر من الأتربة',
          'التأكد من عدم وجود ضغط زائد ناتج عن تعبئة سابقة عشوائية بدون ميزان',
        ],
      },
      {
        step: '02',
        title: 'فحص فيوز المكيف والريليه والدائرة الكهربائية',
        duration: '10 - 15 دقيقة',
        summary:
          'اختبار علبة الفيوزات تحت الكبوت للتحقق من فيوز الكمبروسر (A/C Clutch Fuse)، والريليه (Relay)، وحساس الضغط المنخفض، وإشارة الكمبيوتر قبل افتراض عطل ميكانيكي.',
        technicalChecks: [
          'قياس وصول جهد 12 فولت إلى كلتش الكمبروسر أو بلف التحكم الإلكتروني',
          'فحص مقاومة ملف الكلتش وتبديل الريليه الاختباري للتحقق من عدم وجود تقطيع حراري',
          'قراءة أكواد أعطال وحدة التكييف عبر جهاز OBD-II لكشف أعطال الحساسات وبوابات الهواء',
        ],
      },
      {
        step: '03',
        title: 'ضغط النيتروجين الجاف وكشف التهريب بالليزر',
        duration: '20 - 30 دقيقة',
        summary:
          'في حال نقص الفريون، يُضغط النظام بغاز النيتروجين الجاف حتى 200–250 PSI مع فحص المواسير، الرديتر، صوفة الكمبروسر، وفتحات الثلاجة بكاشف إلكتروني/ليزري دقيق.',
        technicalChecks: [
          'مراقبة ثبات مؤشر الضغط لمدة 15 دقيقة للتأكد من وجود أو غياب تهريب دقيق',
          'فحص صمامات التعبئة (إبر البلف) ووصلات الأورنج (O-Rings) التي تجف بفعل حرارة الرياض',
          'تحديد تهريب الثلاجة الداخلية عبر مجرى التصريف وفتحات التهوية بدون فك الطبلون عبثاً',
        ],
      },
      {
        step: '04',
        title: 'سحب الرطوبة بالتفريغ العميق (Deep Vacuum)',
        duration: '30 - 45 دقيقة',
        summary:
          'تفريغ كامل لدورة التكييف بمضخة فاكيوم ثنائية المرحلة حتى أقل من 500 ميكرون لتبخير الرطوبة والهواء المحبوس، لأن الرطوبة تتفاعل مع الزيت وتكوّن أحماضاً تتلف الكمبروسر.',
        technicalChecks: [
          'إجراء اختبار ثبات التفريغ (Vacuum Decay Test) للتأكد من إحكام النظام بالكامل',
          'تنظيف المواسير كيميائياً واستبدال فلتر المجفف (Receiver Drier) عند تغيير الكمبروسر',
        ],
      },
      {
        step: '05',
        title: 'شحن R134a أو R1234yf بالميزان الرقمي واختبار الحمل الحراري',
        duration: '15 - 25 دقيقة',
        summary:
          'وزن الفريون الأصلي بالجرام وفق ملصق المصنع بدقة ±5 جرام مع ضبط كمية ولزوجة زيت PAG أو POE للسيارات الهجينة، ثم اختبار الأداء تحت حمل حراري فعلي.',
        technicalChecks: [
          'التحقق من وصول حرارة فتحات التكييف إلى 6–9 درجات مئوية عند الوقوف',
          'توثيق قراءات الضغط النهائية وتسليم تقرير الفحص والضمان المكتوب للعميل',
        ],
      },
    ],
    equipmentMeta: {
      eyebrow: 'تجهيزات ومعدات الورشة',
      title: 'معدات فحص وشحن معتمدة لمعايير الوكالات',
      description:
        'جودة إصلاح مكيف السيارة تعتمد على دقة أجهزة القياس بقدر اعتمادها على خبرة الفني. نستخدم تجهيزات معايرة للتعامل مع أنظمة R134a و R1234yf والسيارات الهجينة.',
    },
    equipmentSpecs: [
      {
        name: 'محطة سحب وشحن رقمية مزدوجة الغاز',
        category: 'شحن الفريون والزيت',
        purpose: 'سحب الغاز القديم، تنقيته، تفريغ الرطوبة، وإعادة شحن غاز R134a أو R1234yf بدقة رقمية بالجرام.',
        standard: 'دقة وزن ±5 جرام وفق جدول الصانع لكل موديل',
      },
      {
        name: 'كاشف تسريب إلكتروني وليزري + منظومة نيتروجين جاف',
        category: 'كشف التسريب',
        purpose: 'رصد التسريبات المجهرية في الرديتر، المواسير، والثلاجة الداخلية دون فك ديكورات الطبلون بلا مبرر.',
        standard: 'اختبار ضغط آمن حتى 250 PSI بدون إدخال رطوبة هواء',
      },
      {
        name: 'مضخة تفريغ ثنائية المرحلة مع مقياس ميكرون رقمي',
        category: 'تجهيز الدورة',
        purpose: 'إزالة الهواء والرطوبة بالكامل قبل الشحن لمنع تجمد صمام التمدد وتأكسد زيت الكمبروسر.',
        standard: 'تفريغ عميق أقل من 500 ميكرون مع اختبار ثبات',
      },
      {
        name: 'جهاز فحص كمبيوتر OBD-II متخصص بوحدات HVAC + كاميرا حرارية',
        category: 'التشخيص الإلكتروني',
        purpose: 'قراءة حساسات الضغط العالي، حساس حرارة الثلاجة، وبوابات خلط الهواء، ورصد التفاوت الحراري بين الفتحات.',
        standard: 'دعم أنظمة التكييف المزدوج والسيارات اليابانية والكورية والأمريكية والأوروبية',
      },
    ],
    heatLoadMeta: {
      eyebrow: 'التعامل مع صيف الرياض (+45 درجة مئوية)',
      title: 'لماذا تختلف صيانة مكيف السيارة في مناخ الرياض الحار؟',
      description:
        'في ذروة صيف الرياض، تتجاوز حرارة الأسفلت 60 درجة مئوية، ما يضاعف الحمل الحراري على الرديتر والكمبروسر ويكشف أي خطأ بسيط في كمية الفريون أو كفاءة المراوح.',
    },
    heatLoadPrinciples: [
      {
        title: 'خطورة الشحن العشوائي الزائد',
        metric: 'فصل فوق 300 PSI',
        explanation:
          'إضافة 100 جرام زيادة من الفريون بدون ميزان قد تبدو مقبولة في الليل، لكنها ترفع ضغط الخط العالي ظهراً فوق 300 PSI فيفصل حساس الأمان ويتوقف التبريد فجأة في الزحمة.',
      },
      {
        title: 'انسداد زعانف الرديتر بغبار الصحراء',
        metric: 'فقدان حتى 35% من التبريد',
        explanation:
          'تراكم الأتربة الناعمة بين رديتر المكيف ورديتر المحرك يمنع تبديد الحرارة عند الوقوف في الإشارات، ما يرفع حرارة المحرك ويُضعف التبريد حتى لو كان الكمبروسر سليماً.',
      },
      {
        title: 'اختيار زيت الكمبروسر الصحيح',
        metric: 'PAG 46 / PAG 100 / POE',
        explanation:
          'استخدام لزوجة خاطئة أو خلط زيت PAG داخل السيارات الهجينة التي تتطلب زيت POE عازل للكهرباء يؤدي لتلف سريع في ملفات الكمبروسر الكهربائي.',
      },
      {
        title: 'كفاءة فلتر المقصورة وبوابة التدوير',
        metric: 'تبديل كل 15,000 كم',
        explanation:
          'فلتر المكيف المتسخ يخنق تدفق الهواء على الثلاجة ويجعلها تتجمد أو تنبعث منها رائحة رطوبة، كما أن تشغيل تدوير الهواء الداخلي يقلل الحمل الحراري بنسبة كبيرة.',
      },
    ],
    turnaroundMeta: {
      eyebrow: 'مدة التنفيذ المتوقعة',
      title: 'كم يستغرق إصلاح مكيف السيارة من الاستلام حتى التسليم؟',
      description:
        'نلتزم بجدول زمني واقعي وواضح منذ لحظة الاستلام؛ معظم أعمال الفحص وتعبئة الفريون وكشف التهريب وتغيير الكمبروسر تُنجز في نفس اليوم داخل الرياض.',
      tableHeaders: {
        service: 'نوع الخدمة أو الإصلاح',
        duration: 'المدة التقديرية',
        sameDay: 'إنجاز نفس اليوم',
        notes: 'ملاحظات التنفيذ',
      },
    },
    turnaroundTimelines: [
      {
        service: 'فحص شامل (ضغط + فيوزات وريليه + كمبيوتر)',
        typicalDuration: '30 - 45 دقيقة',
        sameDayEligible: 'نعم، فوري',
        notes: 'تسليم تقرير فني مفصل مع عرض سعر واضح قبل أي إصلاح.',
      },
      {
        service: 'فحص تسريب بالنيتروجين والليزر + تعبئة فريون بالميزان',
        typicalDuration: '60 - 90 دقيقة',
        sameDayEligible: 'نعم',
        notes: 'يشمل التفريغ العميق 30–45 دقيقة للتأكد من خلو الدورة من الرطوبة.',
      },
      {
        service: 'تغيير بلف كمبروسر إلكتروني أو مروحة رديتر أو بوابة هواء',
        typicalDuration: '1.5 - 3 ساعات',
        sameDayEligible: 'نعم',
        notes: 'يُجرى اختبار تبريد عند الوقوف لمدة 20 دقيقة قبل التسليم.',
      },
      {
        service: 'تغيير كمبروسر + غسيل دورة التكييف + رديتر ومجفف',
        typicalDuration: '3 - 5 ساعات',
        sameDayEligible: 'نعم (مع الحجز الصباحي)',
        notes: 'غسيل الدورة ضروري لإزالة برادة الحديد وضمان عدم تلف الكمبروسر الجديد.',
      },
      {
        service: 'استبدال ثلاجة المكيف الداخلية (فك وتركيب الطبلون)',
        typicalDuration: 'يوم عمل كامل (6 - 8 ساعات)',
        sameDayEligible: 'حسب نوع السيارة',
        notes: 'فك دقيق للظفيرة والديكورات مع اختبار تسريب بالنيتروجين قبل إغلاق الطبلون.',
      },
    ],
    guides: {
      fuseLeak: {
        eyebrow: 'دليل الفحص الفني السريع',
        title: 'فيوز المكيف، أسباب توقف التبريد، وكيف نكتشف تسريب الفريون بدقة',
        intro:
          'قبل دفع تكاليف تغيير قطع كبيرة، تساعدك هذه القائمة الفنية من ورشة أوتو سيف في الرياض على التمييز بين الأعطال الكهربائية البسيطة (مثل فيوز المكيف أو الريليه) وبين تسريب الفريون الفعلي.',
        items: [
          {
            heading: '1. فحص فيوز المكيف والريليه في السيارة (عند توقف التبريد فجأة)',
            badge: 'فحص كهربائي',
            summary:
              'إذا ضغطت على زر A/C ولم تسمع صوت لقطة الكمبروسر أو لم ينخفض مؤشر RPM قليلاً، فقد يكون السبب احتراق فيوز المكيف أو تلف الريليه وليس الكمبروسر نفسه.',
            checks: [
              'افتح علبة الفيوزات الرئيسية تحت الكبوت وابحث على الغطاء عن رمز A/C COMP أو MG CLT (عادة 10A أو 15A).',
              'تفقد السلك المعدني داخل الفيوز؛ إذا كان مقطوعاً أو مسوداً فاستبدله بنفس الأمبير تماماً.',
              'يمكن اختبار ريليه المكيف بتبديله مؤقتاً بريليه مطابق في نفس العلبة (مثل ريليه البوري)؛ إذا عمل الكمبروسر فالعطل في الريليه فقط.',
              'إذا احترق الفيوز مجدداً فور التشغيل فهذا يشير إلى التماس في ملف الكلتش (Clutch Coil) ويحتاج فحصاً كهربائياً بالورشة.',
            ],
          },
          {
            heading: '2. أبرز أسباب عدم عمل تكييف السيارة أو ضعف التبريد',
            badge: 'تشخيص الأعطال',
            summary:
              'تتعدد أسباب عدم عمل تكييف السيارة بين نقص الفريون وحماية حساس الضغط، أو ضعف مروحة الرديتر، أو تلف بلف الكمبروسر الإلكتروني.',
            checks: [
              'انخفاض ضغط الفريون تحت الحد الأدنى يدفع حساس الأمان (Low Pressure Switch) لفصل الكمبروسر تلقائياً لحمايته.',
              'توقف المروحة الكهربائية الأمامية أو ضعف سرعتها الثانية يرفع حرارة المكثف فيتحول الهواء لحار عند الإشارات.',
              'عطل بلف التحكم الإلكتروني في السيارات الحديثة يجعل الكمبروسر يدور دون ضغط كافٍ عند الوقوف.',
              'تلف حساس حرارة الثلاجة يؤدي لتجمدها وانسداد مرور الهواء بعد 15 دقيقة من التشغيل.',
            ],
          },
          {
            heading: '3. كيف تكتشف تسريب الفريون في السيارة بدون تخمين؟',
            badge: 'كشف التسريب',
            summary:
              'دورة تكييف السيارة مغلقة ولا تستهلك الفريون مع الوقت؛ أي نقص متكرر يعني وجود تسريب يجب تحديد موقعه قبل إعادة التعبئة.',
            checks: [
              'الفحص البصري المبدئي: ابحث عن بقع زيت خفيفة ممزوجة بالغبار حول وصلات المواسير أو واجهة الرديتر، لأن غاز الفريون يسحب معه زيت الكمبروسر عند التسريب.',
              'اختبار النيتروجين الجاف والليزر: في الورشة نضغط الدورة بالنيتروجين الجاف ونفحص المواسير وإبر التعبئة وصوفة الكمبروسر بالكاشف الإلكتروني.',
              'كشف تسريب الثلاجة الداخلية: نستخدم مجس الكاشف الإلكتروني عند فتحات التهوية ومجرى تصريف الماء للتأكد من سلامة الثلاجة قبل اتخاذ قرار فك الطبلون.',
            ],
          },
        ],
      },
      costDuration: {
        eyebrow: 'الشفافية في التكلفة ووقت الإصلاح',
        title: 'ما الذي يحدد تكلفة تعبئة الفريون وإصلاح مكيف السيارة ومدة التنفيذ؟',
        intro:
          'تختلف تكلفة شحن المكيف أو إصلاحه في الرياض حسب نوع الغاز وكميته بالجرام، وحالة دورة التبريد، وما إذا كانت السيارة تحتاج فحص تهريب أو غسيل دورة قبل الشحن.',
        items: [
          {
            heading: 'تكلفة تعبئة فريون السيارة: R134a مقابل R1234yf',
            badge: 'شحن الفريون',
            summary:
              'تبدأ تكلفة شحن فريون R134a الأصلي بالميزان الإلكتروني عادة من 150 إلى 300 ريال حسب سعة السيارة (سيدان مقابل دفع رباعي بمكيفين)، بينما يرتفع سعر غاز R1234yf الحديث لارتفاع تكلفة الغاز الأصلي ومعداته.',
            checks: [
              'السعر الشفاف يشمل تفريغ الرطوبة بالفاكيوم، ضبط زيت الكمبروسر، والشحن الدقيق بالجرام وفق جدول الوكالة.',
              'إعادة التعبئة دون إصلاح التسريب توفر مبلغاً مؤقتاً لكنها تتكرر خلال أسابيع وتعرض الكمبروسر لنقص الزيت.',
            ],
          },
          {
            heading: 'متى يرتفع سعر إصلاح الكمبروسر وكيف تتجنب التكاليف الزائدة؟',
            badge: 'توفير مدروس',
            summary:
              'كثير من حالات ضعف التبريد عند الوقوف تُحل بتغيير بلف الكمبروسر الإلكتروني أو مروحة الرديتر بتكلفة أقل بكثير من استبدال كمبروسر كامل.',
            checks: [
              'عند تلف الكمبروسر الداخلي وخروج برادة حديد في المواسير، يصبح غسيل الدورة واستبدال الرديتر والمجفف ضرورياً لحماية الكمبروسر الجديد وتفعيل الضمان.',
              'يمكن تقسيط كامل الفاتورة (القطع وأجور العمل) على 4 دفعات شهرية بدون فوائد عبر تابي وتمارا.',
            ],
          },
          {
            heading: 'علاقة وقت الإصلاح بجودة التبريد على المدى الطويل',
            badge: 'معيار الجودة',
            summary:
              'اختصار وقت التفريغ العميق أو تخطي اختبار ثبات الضغط يؤدي لبقاء الرطوبة داخل الدورة وضعف التبريد في صيف الرياض، لذلك نخصص وقتاً كافياً لكل مرحلة فحص.',
            checks: [
              'الفحص السريع والشحن بالميزان يستغرقان 60 إلى 90 دقيقة شاملة الفاكيوم واختبار التبريد.',
              'تغيير الكمبروسر مع غسيل الدورة يُنجز خلال 3 إلى 5 ساعات عند الحجز المسبق.',
            ],
          },
        ],
      },
    },
    contextualLinks: {
      about: {
        eyebrow: 'خطوتك التالية مع أوتو سيف',
        title: 'استكشف خدماتنا في الرياض والأسعار وخيارات الحجز',
        intro:
          'سواء كنت تقارن خيارات الصيانة أو ترغب بفحص فوري لمكيف سيارتك، هذه الصفحات تجمع كل التفاصيل التي تحتاجها.',
        links: [
          {
            path: '/services/riyadh',
            label: 'خدمات صيانة مكيفات السيارات في الرياض',
            description: 'تغطية شاملة لأحياء الرياض مع خيارات التسليم للورشة أو الاستلام والإرجاع.',
            cta: 'استعرض خدمات الرياض',
          },
          {
            path: '/pricing',
            label: 'أسعار صيانة مكيف السيارة وخطط الخدمة',
            description: 'تفاصيل خطط الخدمة، تقسيط تابي وتمارا، وسياسة مطابقة السعر الموحدة.',
            cta: 'اطلع على الأسعار',
          },
          {
            path: '/contact',
            label: 'حجز موعد فحص أو استشارة فنية',
            description: 'اختر التسليم للورشة أو الاستلام من موقعك وتواصل مباشرة مع الفريق الفني.',
            cta: 'احجز موعدك الآن',
          },
        ],
      },
      workshop: {
        eyebrow: 'روابط مفيدة قبل زيارة الورشة',
        title: 'تعرّف على خدمات الرياض والأسعار واحجز موعدك',
        intro:
          'جهّز زيارتك لورشة أوتو سيف بمراجعة نطاق الخدمات في الرياض وخطط التسعير وخيارات الاستلام.',
        links: [
          {
            path: '/services/riyadh',
            label: 'تغطية ورشة تكييف السيارات في الرياض',
            description: 'تفاصيل خدمات الفحص بالليزر، شحن الفريون، وتغيير الكمبروسر في الرياض.',
            cta: 'خدماتنا في الرياض',
          },
          {
            path: '/pricing',
            label: 'دليل الأسعار وخيارات التقسيط',
            description: 'تعرف على آلية التسعير الشفاف بعد الفحص وخيارات الدفع عبر تابي وتمارا.',
            cta: 'صفحة الأسعار',
          },
          {
            path: '/contact',
            label: 'حجز التسليم للورشة أو الاستلام من موقعك',
            description: 'احجز موعد فحص لسيارتك أو اطلب خدمة الاستلام والإرجاع داخل الرياض.',
            cta: 'تواصل واحجز الآن',
          },
        ],
      },
      contact: {
        eyebrow: 'موارد مساعدة قبل تأكيد الحجز',
        title: 'راجع خدماتنا في الرياض وخطط الأسعار قبل الحجز',
        intro:
          'لضمان وضوح كامل قبل تسليم سيارتك، يمكنك استعراض قائمة الخدمات والأسعار أو العودة لخيارات الحجز أعلاه.',
        links: [
          {
            path: '/services/riyadh',
            label: 'خدمات صيانة تكييف السيارات في الرياض',
            description: 'تعرّف على جميع خدمات التكييف المتوفرة في ورشتنا وتغطية أحياء الرياض.',
            cta: 'تصفح خدمات الرياض',
          },
          {
            path: '/pricing',
            label: 'تفاصيل الأسعار وضمان أفضل سعر للقطع',
            description: 'راجع تفاصيل خطط الخدمة والتقسيط بدون فوائد وسياسة الضمان الموحدة.',
            cta: 'عرض صفحة الأسعار',
          },
          {
            path: '/contact',
            label: 'خيارات الحجز المباشر مع ورشة أوتو سيف',
            description: 'اختر بين التسليم للورشة أو الاستلام والإرجاع من موقعك في الرياض.',
            cta: 'العودة لخيارات الحجز',
          },
        ],
      },
      tools: {
        eyebrow: 'من التشخيص الرقمي إلى التنفيذ الميداني',
        title: 'جاهز لفحص مكيف سيارتك في ورشة أوتو سيف بالرياض؟',
        intro:
          'بعد استخدام الأدوات والحاسبات المجانية، يمكنك مراجعة خدمات الورشة والأسعار وحجز فحص ليزر وضغط شامل.',
        links: [
          {
            path: '/services/riyadh',
            label: 'خدمات إصلاح مكيف السيارات في الرياض',
            description: 'فحص ليزر، تعبئة فريون بالميزان الإلكتروني، وتغيير الكمبروسر والرديتر.',
            cta: 'خدمات الرياض',
          },
          {
            path: '/pricing',
            label: 'أسعار الصيانة وخطط الدفع والتقسيط',
            description: 'تسعير شفاف للقطع وأجور العمل مع تقسيط تابي وتمارا بدون فوائد.',
            cta: 'عرض الأسعار',
          },
          {
            path: '/contact',
            label: 'حجز فحص مكيف السيارة الآن',
            description: 'تواصل معنا لتأكيد موعد التسليم للورشة أو طلب الاستلام من موقعك.',
            cta: 'احجز فحصاً الآن',
          },
        ],
      },
      diagnostic: {
        eyebrow: 'تأكيد التشخيص بأجهزة الورشة',
        title: 'انتقل من التشخيص الأولي إلى الفحص الدقيق في الرياض',
        intro:
          'تمنحك الأداة التفاعلية صورة أولية دقيقة، ويؤكد فريقنا العطل عملياً بقياس الضغط وكشف التهريب بالنيتروجين والليزر.',
        links: [
          {
            path: '/services/riyadh',
            label: 'خدمات فحص وإصلاح مكيف السيارة في الرياض',
            description: 'اكتشف خدمات كشف التهريب وتعبئة الفريون وإصلاح الكمبروسر في الرياض.',
            cta: 'خدمات الرياض',
          },
          {
            path: '/pricing',
            label: 'دليل الأسعار والضمان الموحد',
            description: 'اطلع على خطط الخدمة وسياسة مطابقة السعر الموثّقة وخيارات التقسيط.',
            cta: 'صفحة الأسعار',
          },
          {
            path: '/contact',
            label: 'حجز فحص ليزر وتشخيص شامل بالورشة',
            description: 'احجز موعدك الآن لتأكيد سبب العطل واستلام عرض سعر شفاف قبل الإصلاح.',
            cta: 'احجز موعد الفحص',
          },
        ],
      },
      calculator: {
        eyebrow: 'ثبّت تسعيرتك بعد الفحص الفني',
        title: 'قارن خطط الخدمة واحجز موعدك في الرياض',
        intro:
          'تعطيك الحاسبة تقديراً واقعياً لسوق الرياض؛ وللحصول على عرض سعر نهائي معتمد لسيارتك، راجع الخدمات واحجز فحصاً دقيقاً.',
        links: [
          {
            path: '/services/riyadh',
            label: 'خدمات تكييف السيارات في الرياض',
            description: 'تعرّف على تفاصيل كل خدمة من الفحص والشحن حتى استبدال الكمبروسر والثلاجة.',
            cta: 'خدمات الرياض',
          },
          {
            path: '/pricing',
            label: 'صفحة الأسعار وخطط الخدمة والتقسيط',
            description: 'قارن بين التسليم للورشة والاستلام والإرجاع وراجع شروط الضمان الموحدة.',
            cta: 'مراجعة الأسعار',
          },
          {
            path: '/contact',
            label: 'اطلب عرض سعر رسمي واحجز موعدك',
            description: 'تواصل مع فريق أوتو سيف لتثبيت موعد الفحص وتفعيل تقسيط تابي أو تمارا.',
            cta: 'احجز الآن',
          },
        ],
      },
    },
  },
  en: {
    guarantee: {
      badge: 'Unified Warranty & Price-Match Policy',
      title: 'Transparent Repair Warranty & Verified Parts Price Match',
      shortBullet:
        'Multi-supplier parts price comparison with verified price matching against any lower written quote for the same OEM-grade part before installation',
      widgetBadge: 'Verified pre-installation price match + written Riyadh warranty',
      summary:
        'We compare AC spare parts across multiple vetted Riyadh suppliers before any work begins. If you share a lower written quote from a reputable supplier for the exact same part number and quality tier (OEM or genuine equivalent) before installation is approved, we match that price directly on your invoice and back every repair with a written workmanship warranty.',
      faqAnswer:
        'We compare prices across multiple vetted Riyadh suppliers for the exact same part number and share an itemized quote before installation. If you have a lower written quote from a reputable supplier for the same OEM-grade part, we match that price directly before starting the repair.',
      priceMatchStepTitle: 'Verified Pre-Installation Price Match',
      priceMatchStepBody:
        'If you present a lower written quote from a reputable supplier for the exact same part number and quality grade, we match it directly before installation begins.',
      highlights: [
        'Multi-supplier parts comparison for the exact part number before purchasing',
        'Direct price match against any lower written quote for the same OEM-grade part prior to installation',
        'Written workmanship warranty covering installation quality and leak-free pressure integrity',
        'Complimentary re-inspection of system pressures and leak points if cooling weakens under warranty',
      ],
      warrantyCoverage: [
        {
          label: 'Freon Recharge & Leak Repair',
          detail: '30-day charge-retention and leak-free verification warranty following dry nitrogen and laser testing.',
        },
        {
          label: 'Compressor, Condenser & Evaporator Work',
          detail: '6-month written workmanship warranty (chemical line flush and drier replacement required on seized compressors).',
        },
        {
          label: 'Workshop-Sourced Spare Parts',
          detail: 'Covered by the official dealer or approved distributor warranty with documented part numbers on your invoice.',
        },
      ],
      verificationNote:
        'All parts options, labor estimates, and written warranty terms are shared transparently after technical inspection and before any repair is authorized.',
    },
    workflowMeta: {
      eyebrow: 'Riyadh Workshop Engineering Standards',
      title: 'How Auto Save Diagnoses and Repairs Car AC Systems',
      description:
        'Every vehicle follows a structured five-stage inspection sequence starting with pressure and electrical testing before removing a single part, preventing unnecessary compressor or evaporator replacements.',
    },
    diagnosticStages: [
      {
        step: '01',
        title: 'Intake Dual-Gauge Pressure & Vent Temperature Test',
        duration: '10 - 15 min',
        summary:
          'We record low-side and high-side PSI readings at 800 RPM idle and 2,000 RPM alongside digital vent outlet temperatures to establish a baseline.',
        technicalChecks: [
          'Compare manifold pressures against Riyadh ambient temperatures (40°C to 50°C)',
          'Inspect electric radiator/condenser fan high-speed engagement and fin airflow',
          'Detect overcharged systems caused by unmeasured roadside top-ups',
        ],
      },
      {
        step: '02',
        title: 'Under-Hood Fuse, Relay & Electrical Circuit Verification',
        duration: '10 - 15 min',
        summary:
          'We test the under-hood A/C clutch fuse, relay, low-pressure safety switch, and ECU command signal before diagnosing a mechanical compressor fault.',
        technicalChecks: [
          'Verify 12V supply at the compressor clutch coil or PWM signal at the electronic control valve',
          'Measure coil resistance and perform a relay swap check for heat-soaked intermittent dropouts',
          'Run an OBD-II HVAC module scan for pressure sensor, thermistor, and blend-door codes',
        ],
      },
      {
        step: '03',
        title: 'Dry Nitrogen Pressurization & Laser/Electronic Leak Detection',
        duration: '20 - 30 min',
        summary:
          'When refrigerant is low, we pressurize the circuit with dry nitrogen to 200–250 PSI and scan lines, condenser fins, compressor seals, and cabin drains with a calibrated electronic/laser detector.',
        technicalChecks: [
          'Run a 15-minute pressure-hold test to confirm even microscopic leaks',
          'Inspect Schrader service valves and heat-hardened O-rings prone to cracking in Riyadh summers',
          'Probe cabin vents and the evaporator drain tube to identify core leaks without unnecessary dashboard removal',
        ],
      },
      {
        step: '04',
        title: 'Deep Vacuum Evacuation & Moisture Purge',
        duration: '30 - 45 min',
        summary:
          'We pull a deep vacuum below 500 microns with a dual-stage pump to boil off trapped moisture and non-condensable air that otherwise form corrosive acids inside the compressor.',
        technicalChecks: [
          'Perform a vacuum decay test to verify complete circuit sealing before charging',
          'Flush contaminated lines chemically and replace the receiver drier after compressor failure',
        ],
      },
      {
        step: '05',
        title: 'Digital-Scale R134a / R1234yf Recharge & Heat-Load Sign-Off',
        duration: '15 - 25 min',
        summary:
          'We charge exact factory refrigerant weight (±5g accuracy) with the correct PAG or hybrid-safe POE oil viscosity, followed by an idle heat-load test.',
        technicalChecks: [
          'Confirm stable 6°C–9°C vent outlet temperatures at idle under load',
          'Document final pressure readings and hand over your written warranty summary',
        ],
      },
    ],
    equipmentMeta: {
      eyebrow: 'Workshop Calibration & Tooling',
      title: 'Dealer-Grade Diagnostic & Refrigerant Recovery Equipment',
      description:
        'Accurate car AC repair depends on calibrated measurement instruments. Our Riyadh workshop operates dedicated tooling for R134a, R1234yf, and hybrid electric compressor systems.',
    },
    equipmentSpecs: [
      {
        name: 'Dual-Gas Digital Recovery & Scale Charging Station',
        category: 'Refrigerant & Oil Charging',
        purpose: 'Recovers old gas, purifies refrigerant, pulls deep vacuum, and charges R134a or R1234yf to exact OEM gram specifications.',
        standard: '±5g digital scale accuracy per vehicle manufacturer chart',
      },
      {
        name: 'Electronic/Laser Halogen Sniffer & Dry Nitrogen Rig',
        category: 'Leak Detection',
        purpose: 'Pinpoints pinhole leaks in condensers, hose crimps, service valves, and evaporator cores without tearing down the dashboard unnecessarily.',
        standard: 'Safe dry nitrogen pressure testing up to 250 PSI',
      },
      {
        name: 'Dual-Stage Vacuum Pump with Digital Micron Gauge',
        category: 'Moisture Evacuation',
        purpose: 'Eliminates humidity and air pockets before charging to prevent expansion valve icing and oil breakdown.',
        standard: 'Sub-500-micron deep vacuum with decay verification',
      },
      {
        name: 'OEM-Level OBD-II HVAC Scanner & Infrared Thermal Camera',
        category: 'Electronic Diagnostics',
        purpose: 'Reads live pressure transducer voltages, evaporator freeze sensors, blend-door positions, and vent temperature deltas.',
        standard: 'Full coverage for Japanese, Korean, American, and European vehicles',
      },
    ],
    heatLoadMeta: {
      eyebrow: 'Engineered for 45°C+ Riyadh Summers',
      title: 'Why Riyadh Heat Load Demands Stricter Car AC Standards',
      description:
        'When Riyadh asphalt exceeds 60°C in midsummer traffic, high-side condenser pressures climb rapidly and expose any shortcut in refrigerant weight, fan airflow, or oil selection.',
    },
    heatLoadPrinciples: [
      {
        title: 'Why Unmeasured Overcharging Fails at Midday',
        metric: 'Safety Cutout > 300 PSI',
        explanation:
          'Adding an extra 100g of freon without a digital scale may feel cold at night, but midday heat pushes high-side pressure above 300 PSI, tripping the pressure switch and cutting off cooling in traffic.',
      },
      {
        title: 'Desert Sand Blocking Condenser Heat Rejection',
        metric: 'Up to 35% Cooling Loss',
        explanation:
          'Fine Riyadh dust packs between the AC condenser and engine radiator, restricting airflow at stoplights and causing warm vents even when the compressor is healthy.',
      },
      {
        title: 'Exact Compressor Oil Viscosity & Hybrid Safety',
        metric: 'PAG 46 / PAG 100 / POE',
        explanation:
          'Mixing standard conductive PAG oil into hybrid electric compressors that require dielectric POE oil can damage internal high-voltage windings.',
      },
      {
        title: 'Cabin Filter & Recirculation Efficiency',
        metric: 'Replace Every 15,000 km',
        explanation:
          'A dust-choked cabin filter starves the evaporator core of airflow, triggering core icing and musty odors while forcing the blower motor to work harder.',
      },
    ],
    turnaroundMeta: {
      eyebrow: 'Realistic Turnaround Timelines',
      title: 'How Long Does It Take to Fix a Car AC in Riyadh?',
      description:
        'We give realistic intake-to-handover estimates before work starts. Most electrical diagnostics, laser leak checks, scale recharges, and compressor jobs are completed the same day.',
      tableHeaders: {
        service: 'Service or Repair Job',
        duration: 'Typical Turnaround',
        sameDay: 'Same-Day Ready',
        notes: 'Execution Notes',
      },
    },
    turnaroundTimelines: [
      {
        service: 'Full Diagnostic (Pressure + Fuse/Relay + OBD-II Scan)',
        typicalDuration: '30 - 45 minutes',
        sameDayEligible: 'Yes, while you wait',
        notes: 'Includes a clear fault summary and itemized quote before any repair.',
      },
      {
        service: 'Dry Nitrogen & Laser Leak Test + Digital-Scale Recharge',
        typicalDuration: '60 - 90 minutes',
        sameDayEligible: 'Yes',
        notes: 'Includes a 30–45 minute deep vacuum purge to remove all moisture.',
      },
      {
        service: 'Compressor Control Valve, Condenser Fan, or Blend Door Actuator',
        typicalDuration: '1.5 - 3 hours',
        sameDayEligible: 'Yes',
        notes: 'Verified with a 20-minute stationary heat-load cooling test before handover.',
      },
      {
        service: 'Full Compressor Replacement + Chemical Flush + Condenser/Drier',
        typicalDuration: '3 - 5 hours',
        sameDayEligible: 'Yes (morning booking)',
        notes: 'Line flushing removes metal debris and protects your 6-month workmanship warranty.',
      },
      {
        service: 'Interior Evaporator Core Replacement (Dashboard Removal)',
        typicalDuration: '1 full day (6 - 8 hours)',
        sameDayEligible: 'Model dependent',
        notes: 'Includes nitrogen pressure verification before reassembling dashboard trim.',
      },
    ],
    guides: {
      fuseLeak: {
        eyebrow: 'Workshop Troubleshooting Checklist',
        title: 'AC Fuse Checks, Non-Cooling Causes, and How to Find a Freon Leak',
        intro:
          'Before authorizing expensive mechanical repairs, use this Riyadh workshop checklist to separate simple electrical faults (such as a blown AC fuse or relay) from active refrigerant leaks.',
        items: [
          {
            heading: '1. Checking the Car AC Fuse & Relay When Cooling Stops Suddenly',
            badge: 'Electrical Check',
            summary:
              'If pressing the A/C button produces no compressor clutch click and no slight RPM dip, check the under-hood electrical circuit before assuming compressor failure.',
            checks: [
              'Open the engine-bay fuse box and locate the A/C COMP or MG CLT fuse (typically 10A or 15A) on the lid diagram.',
              'Inspect the metal element for a clean break or dark burn mark, and replace only with the exact factory amperage rating.',
              'Test the A/C relay by temporarily swapping it with an identical non-critical relay (such as the horn relay) in the same box.',
              'If a replacement fuse blows immediately, stop testing—an electrical short in the clutch coil requires workshop multimeter diagnosis.',
            ],
          },
          {
            heading: '2. Most Common Reasons a Car AC Stops Cooling in Riyadh',
            badge: 'Root Causes',
            summary:
              'Loss of cooling typically traces back to low refrigerant pressure triggering the safety switch, weak condenser fans, or a worn electronic control valve.',
            checks: [
              'Low refrigerant pressure drops below the safety threshold, causing the low-pressure switch to keep the compressor off.',
              'A failing or single-speed condenser fan lets head pressure spike at traffic lights, turning vent air warm at idle.',
              'A sticking electronic control valve allows the pulley to spin while failing to build compression at low engine RPM.',
              'A faulty evaporator thermistor lets moisture freeze over the fins, blocking cabin airflow after 10–15 minutes.',
            ],
          },
          {
            heading: '3. How to Find a Freon Leak Accurately Without Guesswork',
            badge: 'Leak Detection',
            summary:
              'Automotive AC is a sealed loop and never consumes refrigerant naturally. If your system needs repeated refills, an active leak must be located and sealed first.',
            checks: [
              'Visual oil-stain check: Look for dark, dust-covered oily residue around aluminum line fittings, Schrader valves, and condenser corners—escaping freon carries compressor oil with it.',
              'Dry nitrogen & electronic/laser scan: In the workshop, we pressurize the circuit to 200–250 PSI with dry nitrogen and sweep every joint with a calibrated leak detector.',
              'Non-invasive evaporator check: Technicians sample the cabin vents and under-body drain tube with a sniffer probe to confirm an evaporator leak before ever removing the dashboard.',
            ],
          },
        ],
      },
      costDuration: {
        eyebrow: 'Pricing & Turnaround Breakdown',
        title: 'What Determines Car AC Charging Cost and Repair Duration?',
        intro:
          'Air conditioner charging cost and total repair time in Riyadh depend on refrigerant type (R134a vs R1234yf), factory gram capacity, leak-repair scope, and whether system flushing is required.',
        items: [
          {
            heading: 'Car Air Conditioner Charging Cost: R134a vs. R1234yf',
            badge: 'Recharge Pricing',
            summary:
              'A proper digital-scale R134a recharge in Riyadh typically ranges from 150 to 300 SAR depending on vehicle capacity (sedan vs. dual-evaporator SUV), while newer R1234yf systems cost more due to specialized refrigerant and recovery tooling.',
            checks: [
              'Transparent charging includes deep vacuum evacuation, exact PAG/POE oil balancing, and factory-weight refrigerant dosing.',
              'Top-ups without leak detection waste money because fresh gas escapes again within days or weeks and starves the compressor of oil.',
            ],
          },
          {
            heading: 'Avoiding Unnecessary Compressor Replacement Costs',
            badge: 'Smart Repair',
            summary:
              'Many vehicles that cool only on the highway need an electronic control valve or condenser fan motor rather than a full compressor replacement.',
            checks: [
              'When an internal compressor seizure spreads metal shavings, flushing the lines and replacing the condenser and receiver drier is mandatory to protect the new unit and preserve warranty coverage.',
              'Eligible repair invoices (parts + labor) can be split into 4 interest-free monthly payments through Tabby or Tamara.',
            ],
          },
          {
            heading: 'Why Proper Vacuum & Testing Time Protects Long-Term Cooling',
            badge: 'Quality Standard',
            summary:
              'Rushing past a 30–45 minute vacuum cycle leaves moisture inside the lines, reducing Riyadh summer cooling efficiency and accelerating internal corrosion.',
            checks: [
              'A complete leak test and digital-scale recharge takes 60–90 minutes including vacuum and vent-temperature validation.',
              'Full compressor replacement with chemical flushing takes 3–5 hours with a morning workshop booking.',
            ],
          },
        ],
      },
    },
    contextualLinks: {
      about: {
        eyebrow: 'Explore Auto Save in Riyadh',
        title: 'View Our Riyadh AC Services, Pricing, and Booking Options',
        intro:
          'Whether you are comparing repair standards or ready to book a technical inspection, explore our core Riyadh service pages below.',
        links: [
          {
            path: '/services/riyadh',
            label: 'Car AC Repair Services in Riyadh',
            description: 'Full workshop and pickup coverage across Riyadh for diagnostics, leak detection, and compressor repair.',
            cta: 'Explore Riyadh Services',
          },
          {
            path: '/pricing',
            label: 'Transparent Car AC Service Pricing',
            description: 'Review Drop-Off and Pickup plans, Tabby & Tamara installments, and our unified price-match policy.',
            cta: 'View Pricing',
          },
          {
            path: '/contact',
            label: 'Book a Car AC Inspection or Consultation',
            description: 'Choose workshop drop-off or door-to-door pickup and connect directly with our technicians.',
            cta: 'Book Your Inspection',
          },
        ],
      },
      workshop: {
        eyebrow: 'Plan Your Workshop Visit',
        title: 'Review Riyadh Services, Pricing, and Booking Options',
        intro:
          'Prepare for your visit to the Auto Save workshop by reviewing our Riyadh service scope, pricing structure, and booking options.',
        links: [
          {
            path: '/services/riyadh',
            label: 'Riyadh Car AC Service Coverage',
            description: 'Laser leak testing, digital-scale freon recharge, and compressor replacement across Riyadh.',
            cta: 'Riyadh Services',
          },
          {
            path: '/pricing',
            label: 'Service Plans, Pricing & Installments',
            description: 'See how itemized post-inspection quotes and 0% Tabby/Tamara installments work.',
            cta: 'View Pricing Page',
          },
          {
            path: '/contact',
            label: 'Schedule Drop-Off or Door-to-Door Pickup',
            description: 'Reserve a diagnostic slot at our workshop or request convenient vehicle pickup in Riyadh.',
            cta: 'Contact & Book Now',
          },
        ],
      },
      contact: {
        eyebrow: 'Helpful Resources Before Booking',
        title: 'Review Our Riyadh AC Services and Pricing Details',
        intro:
          'For full clarity before handing over your vehicle, browse our Riyadh service coverage, transparent pricing plans, or jump back to booking options.',
        links: [
          {
            path: '/services/riyadh',
            label: 'Riyadh Car AC Repair Services',
            description: 'Inspect our full lineup of AC diagnostics, leak testing, recharge, and component repairs in Riyadh.',
            cta: 'Browse Riyadh Services',
          },
          {
            path: '/pricing',
            label: 'Car AC Pricing & Verified Price Match',
            description: 'Review service plans, Tabby/Tamara financing, and our unified warranty and price-match policy.',
            cta: 'Open Pricing Page',
          },
          {
            path: '/contact',
            label: 'Direct Workshop Booking Options',
            description: 'Select Drop-Off or Pickup & Return service and confirm your Riyadh slot on WhatsApp.',
            cta: 'View Booking Options',
          },
        ],
      },
      tools: {
        eyebrow: 'From Digital Tools to Workshop Precision',
        title: 'Ready for an In-Person Car AC Inspection in Riyadh?',
        intro:
          'Once you finish using our free calculators and diagnostic tools, explore our Riyadh services, transparent pricing, and direct booking options.',
        links: [
          {
            path: '/services/riyadh',
            label: 'Car AC Repair & Recharge in Riyadh',
            description: 'Laser leak checks, digital-scale R134a/R1234yf charging, and OEM compressor replacement.',
            cta: 'Riyadh Services',
          },
          {
            path: '/pricing',
            label: 'Transparent AC Repair Pricing & Installments',
            description: 'Clear post-inspection quotes backed by our unified warranty and 0% Tabby/Tamara plans.',
            cta: 'View Pricing',
          },
          {
            path: '/contact',
            label: 'Book Your Riyadh AC Inspection',
            description: 'Schedule workshop drop-off or door-to-door pickup directly with our technical team.',
            cta: 'Book Inspection',
          },
        ],
      },
      diagnostic: {
        eyebrow: 'Confirm Your Diagnosis with Calibrated Equipment',
        title: 'Move from Online Troubleshooting to a Riyadh Workshop Check',
        intro:
          'Use your wizard result as a starting point, then let our technicians confirm the exact fault with pressure gauges, dry nitrogen, and laser leak detection.',
        links: [
          {
            path: '/services/riyadh',
            label: 'Riyadh Car AC Diagnostic & Repair Services',
            description: 'See how we test fuses, pressure switches, freon leaks, and compressors in Riyadh.',
            cta: 'Riyadh Services',
          },
          {
            path: '/pricing',
            label: 'Pricing Guide & Unified Warranty Policy',
            description: 'Review service plans, verified pre-installation price matching, and Tabby/Tamara options.',
            cta: 'View Pricing',
          },
          {
            path: '/contact',
            label: 'Book a Laser Leak Test & AC Check',
            description: 'Reserve a diagnostic slot and receive an itemized repair quote before any work begins.',
            cta: 'Schedule Inspection',
          },
        ],
      },
      calculator: {
        eyebrow: 'Lock In Your Quote After Inspection',
        title: 'Compare Service Plans and Book Your Riyadh Appointment',
        intro:
          'Our calculator gives you a realistic Riyadh market range. Review our service coverage and pricing plans, then book an inspection for an exact itemized quote.',
        links: [
          {
            path: '/services/riyadh',
            label: 'Riyadh Car AC Services & Coverage',
            description: 'Explore every AC service from freon recharge and leak testing to full evaporator replacement.',
            cta: 'Riyadh Services',
          },
          {
            path: '/pricing',
            label: 'Pricing Plans, Warranty & Price Match',
            description: 'Compare Drop-Off vs. Pickup & Return plans and review our unified guarantee terms.',
            cta: 'Review Pricing',
          },
          {
            path: '/contact',
            label: 'Request Your Official Quote & Book Now',
            description: 'Confirm your Riyadh appointment and activate 4-month 0% Tabby or Tamara installments.',
            cta: 'Book Appointment',
          },
        ],
      },
    },
  },
};

export function getWorkshopAuthority(lang: Language): WorkshopAuthorityLocale {
  return WORKSHOP_AUTHORITY[lang];
}
