export type Language = 'en' | 'ar';

export type ServiceId =
  | 'discovery-call'
  | 'brand-identity'
  | 'growth-strategy'
  | 'full-funnel-launch';

export interface ServicePackage {
  id: ServiceId;
  number: string;
  durationMinutes: number;
  priceUsd: number;
  featured?: boolean;
  image?: string;
  name: Record<Language, string>;
  subtitle: Record<Language, string>;
  description: Record<Language, string>;
  cadence: Record<Language, string>;
  deliverables: Record<Language, string[]>;
}

export interface Testimonial {
  id: string;
  name: Record<Language, string>;
  role: Record<Language, string>;
  company: string;
  avatar: string;
  metric: Record<Language, string>;
  quote: Record<Language, string>;
}

export interface ProofMetric {
  value: string;
  label: Record<Language, string>;
  context: Record<Language, string>;
}

export const HERO_IMAGE = '/src/assets/images/hero_nexus_studio_1797702378553.jpg';
export const BRAND_SHOWCASE_IMAGE =
  '/src/assets/images/service_brand_showcase_1797702380522.jpg';
export const CAMPAIGN_SHOWCASE_IMAGE =
  '/src/assets/images/service_digital_campaign_1797702381235.jpg';

export const SERVICES: ServicePackage[] = [
  {
    id: 'discovery-call',
    number: '01',
    durationMinutes: 30,
    priceUsd: 0,
    name: {
      en: 'Strategy Discovery Call',
      ar: 'جلسة استكشاف استراتيجية',
    },
    subtitle: {
      en: 'Initial Consultation',
      ar: 'استشارة أولية مجانية',
    },
    description: {
      en: 'Meet with a senior partner to review your current acquisition funnel, brand positioning, and 90-day growth targets.',
      ar: 'اجتمع مع أحد الشركاء الأوائل لمراجعة مسار الاستحواذ الحالي وتموضع العلامة التجارية وأهداف النمو للـ 90 يومًا القادمة.',
    },
    cadence: {
      en: '30-minute video session',
      ar: 'جلسة مرئية لمدة 30 دقيقة',
    },
    deliverables: {
      en: [
        'Channel & conversion audit notes',
        'Prioritized 90-day action outline',
        'Clear project scope & timeline estimate',
      ],
      ar: [
        'ملاحظات تدقيق القنوات ومعدل التحويل',
        'ملخص خطة عمل مرتبة للـ 90 يومًا',
        'تقدير واضح لنطاق المشروع والجدول الزمني',
      ],
    },
  },
  {
    id: 'brand-identity',
    number: '02',
    durationMinutes: 60,
    priceUsd: 2400,
    image: BRAND_SHOWCASE_IMAGE,
    name: {
      en: 'Brand Identity Sprint',
      ar: 'سبرنت الهوية التجارية',
    },
    subtitle: {
      en: 'Visual & Verbal System',
      ar: 'النظام البصري واللفظي',
    },
    description: {
      en: 'Establish a coherent identity system built for high-trust digital products—typography, color architecture, messaging, and guidelines.',
      ar: 'بناء نظام هوية متماسك مصمم للمنتجات الرقمية عالية الموثوقية يشمل الخطوط والألوان والرسائل والدليل الإرشادي.',
    },
    cadence: {
      en: '60-minute kickoff workshop',
      ar: 'ورشة عمل افتتاحية لمدة 60 دقيقة',
    },
    deliverables: {
      en: [
        'Positioning matrix & tone of voice',
        'Logo suite, type scale & color system',
        'Digital brand book & social templates',
      ],
      ar: [
        'مصفوفة التموضع ونبرة التواصل',
        'حزمة الشعار وسلم الخطوط ونظام الألوان',
        'دليل الهوية الرقمي وقوالب المحتوى',
      ],
    },
  },
  {
    id: 'growth-strategy',
    number: '03',
    durationMinutes: 60,
    priceUsd: 3800,
    featured: true,
    image: CAMPAIGN_SHOWCASE_IMAGE,
    name: {
      en: 'Performance Growth Roadmap',
      ar: 'خارطة طريق نمو الأداء',
    },
    subtitle: {
      en: 'Acquisition & Conversion',
      ar: 'الاستحواذ والتحويل',
    },
    description: {
      en: 'Full diagnostic across paid search, social creative, landing pages, and lifecycle email—delivered as an executable quarterly blueprint.',
      ar: 'تشخيص شامل للإعلانات المدفوعة والمحتوى الإبداعي وصفحات الهبوط والبريد الإلكتروني، يُسلّم كخطة ربع سنوية قابلة للتنفيذ.',
    },
    cadence: {
      en: '60-minute strategy deep dive',
      ar: 'جلسة استراتيجية متعمقة لمدة 60 دقيقة',
    },
    deliverables: {
      en: [
        'Paid acquisition & CAC benchmark model',
        'High-converting landing page wireframes',
        'Creative testing cadence & KPI dashboard',
      ],
      ar: [
        'نموذج قياس تكلفة الاستحواذ والإعلانات',
        'مخططات صفحات هبوط عالية التحويل',
        'خطة اختبار الإعلانات ولوحة مؤشرات الأداء',
      ],
    },
  },
  {
    id: 'full-funnel-launch',
    number: '04',
    durationMinutes: 90,
    priceUsd: 6500,
    name: {
      en: 'Full-Funnel Campaign Launch',
      ar: 'إطلاق حملة تسويقية متكاملة',
    },
    subtitle: {
      en: 'End-to-End Execution',
      ar: 'تنفيذ شامل من البداية للنهاية',
    },
    description: {
      en: 'A dedicated creative and media team to conceive, design, launch, and optimize your flagship product release or quarterly pipeline campaign.',
      ar: 'فريق إبداعي وإعلامي مخصص لتصور وتصميم وإطلاق وتحسين حملة منتجك الرئيسي أو حملات المبيعات ربع السنوية.',
    },
    cadence: {
      en: '90-minute alignment session',
      ar: 'جلسة مواءمة شاملة لمدة 90 دقيقة',
    },
    deliverables: {
      en: [
        'Campaign concept & multi-channel assets',
        'Interactive launch page & analytics setup',
        'Four weeks of live media optimization',
      ],
      ar: [
        'فكرة الحملة وأصول متعددة القنوات',
        'صفحة إطلاق تفاعلية وربط التحليلات',
        'أربعة أسابيع من التحسين الإعلامي المباشر',
      ],
    },
  },
];

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: '+148%',
    label: {
      en: 'Qualified Pipeline',
      ar: 'نمو العملاء المؤهلين',
    },
    context: {
      en: 'Median 6-month lift across B2B partners',
      ar: 'متوسط التحسن خلال 6 أشهر لعملاء B2B',
    },
  },
  {
    value: '3.4×',
    label: {
      en: 'Paid Media Return',
      ar: 'عائد الإعلانات المدفوعة',
    },
    context: {
      en: 'Blended ROAS across launch campaigns in 2025–2026',
      ar: 'متوسط العائد على الإنفاق الإعلاني في 2025–2026',
    },
  },
  {
    value: '42',
    label: {
      en: 'Brands Launched',
      ar: 'علامة تجارية أُطلقت',
    },
    context: {
      en: 'SaaS, fintech, and design-led consumer teams',
      ar: 'شركات SaaS وتقنية مالية وعلامات استهلاكية',
    },
  },
  {
    value: '< 2 hrs',
    label: {
      en: 'Partner Response',
      ar: 'زمن استجابة الشركاء',
    },
    context: {
      en: 'Direct access to senior strategists on every account',
      ar: 'تواصل مباشر مع خبراء الاستراتيجية في كل مشروع',
    },
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'elena',
    name: {
      en: 'Elena Lindholm',
      ar: 'إيلينا ليندولم',
    },
    role: {
      en: 'VP of Marketing',
      ar: 'نائبة رئيس التسويق',
    },
    company: 'Northbeam Cloud',
    avatar: '/src/assets/images/avatar_elena_1797702381532.jpg',
    metric: {
      en: '+142% qualified demos in 5 months',
      ar: '+142% زيادة في العروض المؤهلة خلال 5 أشهر',
    },
    quote: {
      en: 'Before Nexus Studio, our paid spend and landing pages spoke different languages. Within six weeks of our roadmap session, they rebuilt our positioning and lowered cost per qualified demo by 38%.',
      ar: 'قبل العمل مع نيكسوس ستوديو، كانت إعلاناتنا وصفحات الهبوط منفصلة الرسائل. خلال ستة أسابيع فقط من جلسة خارطة الطريق، أعادوا بناء تموضعنا وخفضوا تكلفة العميل المؤهل بنسبة 38%.',
    },
  },
  {
    id: 'marcus',
    name: {
      en: 'Marcus Chen',
      ar: 'ماركوس تشين',
    },
    role: {
      en: 'Co-Founder & CEO',
      ar: 'الشريك المؤسس والرئيس التنفيذي',
    },
    company: 'Veridian Pay',
    avatar: '/src/assets/images/avatar_marcus_1797702380782.jpg',
    metric: {
      en: '$2.4M launch pipeline in 90 days',
      ar: '2.4 مليون دولار مبيعات متوقعة في 90 يومًا',
    },
    quote: {
      en: 'We needed a Series A brand refresh without slowing down product shipping. The sprint structure was remarkably calm, predictable, and clear—every milestone landed on schedule.',
      ar: 'احتجنا إلى تحديث هوية العلامة لجولة التمويل دون إبطاء إطلاق المنتج. كانت تجربة السبرنت هادئة ومنظمة وواضحة، ووصلت كل المخرجات في موعدها تمامًا.',
    },
  },
  {
    id: 'priya',
    name: {
      en: 'Priya Subramanian',
      ar: 'بريا سوبرامانيان',
    },
    role: {
      en: 'Head of Product Growth',
      ar: 'رئيسة نمو المنتجات',
    },
    company: 'Kestrel Labs',
    avatar: '/src/assets/images/avatar_priya_1797702382187.jpg',
    metric: {
      en: '4.1× return on launch media spend',
      ar: 'عائد 4.1× على إنفاق حملة الإطلاق',
    },
    quote: {
      en: 'Booking our first discovery call took less than a minute, and we walked away with sharper insight than agencies three times their size delivered in a month of retainers.',
      ar: 'استغرق حجز الجلسة الأولى أقل من دقيقة، وخرجنا برؤى استراتيجية أدق مما قدمته وكالات أكبر بثلاثة أضعاف خلال شهر كامل.',
    },
  },
];

export const AVAILABLE_TIME_SLOTS = [
  '09:00',
  '10:00',
  '11:30',
  '13:30',
  '15:00',
  '16:30',
] as const;

export interface TimezoneOption {
  id: string;
  label: Record<Language, string>;
  short: string;
  offsetHoursFromPT: number;
}

export const TIMEZONE_OPTIONS: TimezoneOption[] = [
  {
    id: 'PT',
    label: { en: 'Pacific Time (PT)', ar: 'توقيت المحيط الهادئ (PT)' },
    short: 'PT',
    offsetHoursFromPT: 0,
  },
  {
    id: 'ET',
    label: { en: 'Eastern Time (ET)', ar: 'التوقيت الشرقي (ET)' },
    short: 'ET',
    offsetHoursFromPT: 3,
  },
  {
    id: 'GMT',
    label: { en: 'London (GMT)', ar: 'لندن (GMT)' },
    short: 'GMT',
    offsetHoursFromPT: 8,
  },
  {
    id: 'EET',
    label: { en: 'Cairo (EET)', ar: 'القاهرة (EET)' },
    short: 'EET',
    offsetHoursFromPT: 10,
  },
  {
    id: 'AST',
    label: { en: 'Riyadh (AST)', ar: 'الرياض (AST)' },
    short: 'AST',
    offsetHoursFromPT: 11,
  },
];

export function formatSlotForTimezone(
  time24PT: string,
  timezoneId: string,
  lang: Language,
): string {
  const tz = TIMEZONE_OPTIONS.find((item) => item.id === timezoneId) ?? TIMEZONE_OPTIONS[0];
  const [hourStr, minStr] = time24PT.split(':');
  const totalMinutes = Number(hourStr) * 60 + Number(minStr) + tz.offsetHoursFromPT * 60;
  const wrappedMinutes = ((totalMinutes % 1440) + 1440) % 1440;
  const hour = Math.floor(wrappedMinutes / 60);
  const min = String(wrappedMinutes % 60).padStart(2, '0');
  const dayOffset = totalMinutes >= 1440 ? (lang === 'ar' ? ' (+1 يوم)' : ' (+1d)') : '';
  const period = hour >= 12 ? (lang === 'ar' ? 'م' : 'PM') : lang === 'ar' ? 'ص' : 'AM';
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12}:${min} ${period}${dayOffset}`;
}

export interface ProcessStep {
  number: string;
  title: Record<Language, string>;
  duration: Record<Language, string>;
  description: Record<Language, string>;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: {
      en: 'Discovery & Alignment',
      ar: 'الاستكشاف ومواءمة الأهداف',
    },
    duration: {
      en: 'Day 1',
      ar: 'اليوم الأول',
    },
    description: {
      en: 'We review your audience, funnel metrics, and positioning so every creative and media decision starts from shared facts.',
      ar: 'نراجع جمهورك المستهدف ومؤشرات الأداء والتموضع الحالي لتنطلق كل القرارات الإبداعية والإعلامية من بيانات واضحة.',
    },
  },
  {
    number: '02',
    title: {
      en: 'Focused Strategy Sprint',
      ar: 'سبرنت التخطيط والتصميم',
    },
    duration: {
      en: 'Week 1–2',
      ar: 'الأسبوع 1–2',
    },
    description: {
      en: 'Senior strategists and designers craft your brand system, landing architecture, and campaign plan with calm weekly checkpoints.',
      ar: 'يعمل فريقنا الأول على بناء نظام الهوية ومخططات صفحات الهبوط وخطة الحملات مع نقاط متابعة أسبوعية منظمة.',
    },
  },
  {
    number: '03',
    title: {
      en: 'Launch & Live Optimization',
      ar: 'الإطلاق والتحسين المستمر',
    },
    duration: {
      en: 'Week 3–6',
      ar: 'الأسبوع 3–6',
    },
    description: {
      en: 'We ship assets, instrument conversion tracking, and refine creative and spend against qualified pipeline outcomes.',
      ar: 'نطلق الأصول ونربط قياس التحويلات ونواصل تحسين الإعلانات والإنفاق بناءً على النتائج الحقيقية للعملاء المؤهلين.',
    },
  },
];

export interface FaqItem {
  id: string;
  question: Record<Language, string>;
  answer: Record<Language, string>;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'discovery',
    question: {
      en: 'What happens during the complimentary discovery call?',
      ar: 'ماذا يحدث خلال جلسة الاستكشاف المجانية؟',
    },
    answer: {
      en: 'A senior partner spends 30 minutes reviewing your current brand, acquisition channels, and 90-day goals. You leave with actionable notes and a clear scope estimate—never a generic sales pitch.',
      ar: 'يمضي أحد الشركاء الأوائل 30 دقيقة لمراجعة هويتك الحالية وقنوات الاستحواذ وأهداف الـ 90 يومًا. تخرج بملاحظات عملية وتقدير واضح لنطاق العمل دون عروض بيع تقليدية.',
    },
  },
  {
    id: 'reschedule',
    question: {
      en: 'Can I reschedule or cancel my booked appointment?',
      ar: 'هل يمكنني تعديل موعدي أو إلغاؤه لاحقًا؟',
    },
    answer: {
      en: 'Yes. Signed-in clients can cancel directly from My Bookings at least 24 hours before the session, and we are happy to move your slot to another weekday at no fee.',
      ar: 'نعم. يمكن للعملاء المسجلين إلغاء الحجز مباشرة من قسم «مواعيدي» قبل 24 ساعة من الجلسة، ويسعدنا نقل الموعد إلى أي يوم عمل آخر دون رسوم.',
    },
  },
  {
    id: 'payment',
    question: {
      en: 'Is payment required when reserving a paid package online?',
      ar: 'هل يُطلب الدفع الإلكتروني عند حجز باقة مدفوعة؟',
    },
    answer: {
      en: 'No card is charged during scheduling. Your calendar slot locks instantly, and we issue a transparent invoice after confirming final deliverables during kickoff.',
      ar: 'لا يُطلب إدخال بطاقة دفع عند الحجز. يتم تثبيت موعدك فورًا في التقويم، ثم نرسل فاتورة واضحة بعد تأكيد المخرجات النهائية في جلسة الانطلاق.',
    },
  },
  {
    id: 'timezones',
    question: {
      en: 'Do you work with teams outside North America?',
      ar: 'هل تتعاونون مع فرق خارج أمريكا الشمالية؟',
    },
    answer: {
      en: 'Yes—more than half of our partners operate across Europe and the Middle East. Use the timezone toggle in Step 2 to view session times in London, Cairo, or Riyadh.',
      ar: 'نعم، يعمل أكثر من نصف شركائنا من أوروبا والشرق الأوسط. استخدم محدد المنطقة الزمنية في الخطوة الثانية لعرض المواعيد بتوقيت لندن أو القاهرة أو الرياض.',
    },
  },
];

export function formatTimeDisplay(time24: string, lang: Language): string {
  const [hourStr, minStr] = time24.split(':');
  const hour = Number(hourStr);
  const period = hour >= 12 ? (lang === 'ar' ? 'م' : 'PM') : lang === 'ar' ? 'ص' : 'AM';
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12}:${minStr} ${period}`;
}

export function formatPrice(priceUsd: number, lang: Language): string {
  if (priceUsd === 0) {
    return lang === 'ar' ? 'مجانية' : 'Complimentary';
  }
  return `$${priceUsd.toLocaleString('en-US')}`;
}

export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function buildSlotId(dateKey: string, time24: string): string {
  return `${dateKey}_${time24.replace(':', '-')}`;
}

export function formatDateLong(dateKey: string, lang: Language): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function generateBookingCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const pick = (len: number) =>
    Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  return `NXS-${pick(4)}-${pick(2)}`;
}

export function downloadIcsFile(params: {
  bookingCode: string;
  serviceName: string;
  dateKey: string;
  time24: string;
  durationMinutes: number;
  clientName: string;
  notes: string;
}): void {
  const [y, m, d] = params.dateKey.split('-').map(Number);
  const [hh, mm] = params.time24.split(':').map(Number);
  const start = new Date(y, m - 1, d, hh, mm, 0);
  const end = new Date(start.getTime() + params.durationMinutes * 60_000);

  const fmtUtc = (dt: Date) =>
    dt
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}/, '');

  const escapeIcs = (str: string) =>
    str.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Nexus Studio//Booking Platform//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${params.bookingCode}@nexusstudio.agency`,
    `DTSTAMP:${fmtUtc(new Date())}`,
    `DTSTART:${fmtUtc(start)}`,
    `DTEND:${fmtUtc(end)}`,
    `SUMMARY:${escapeIcs(`Nexus Studio — ${params.serviceName}`)}`,
    `DESCRIPTION:${escapeIcs(
      `Booking Ref: ${params.bookingCode}\nClient: ${params.clientName}\n${
        params.notes ? `Notes: ${params.notes}` : 'Video link will be shared prior to session.'
      }`,
    )}`,
    'LOCATION:Google Meet (Nexus Studio Online Room)',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `nexus-studio-${params.bookingCode}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportBookingsToCsv(
  rows: Array<{
    bookingCode: string;
    serviceName: string;
    date: string;
    time: string;
    clientName: string;
    clientEmail: string;
    company: string;
    phone: string;
    priceUsd: number;
    status: string;
  }>,
): void {
  const escapeCsv = (val: string | number) => {
    const str = String(val ?? '');
    if (/[",\n\r]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const headers = [
    'Reference',
    'Service',
    'Date',
    'Time (PT)',
    'Client Name',
    'Email',
    'Company',
    'Phone',
    'Fee (USD)',
    'Status',
  ];

  const csvLines = [
    headers.join(','),
    ...rows.map((r) =>
      [
        r.bookingCode,
        r.serviceName,
        r.date,
        r.time,
        r.clientName,
        r.clientEmail,
        r.company,
        r.phone,
        r.priceUsd,
        r.status,
      ]
        .map(escapeCsv)
        .join(','),
    ),
  ];

  const blob = new Blob([csvLines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `nexus-studio-bookings-${toDateKey(new Date())}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
