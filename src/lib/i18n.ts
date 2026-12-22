import type { Language } from '../data/studioData';

export interface Translations {
  nav: {
    services: string;
    results: string;
    testimonials: string;
    book: string;
    switchLang: string;
    bookCta: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    studioCaption: string;
    studioHours: string;
  };
  services: {
    kicker: string;
    heading: string;
    subheading: string;
    includedLabel: string;
    selectPackageCta: string;
    selectedBadge: string;
    minutesUnit: string;
  };
  testimonials: {
    kicker: string;
    heading: string;
    subheading: string;
  };
  booking: {
    kicker: string;
    heading: string;
    subheading: string;
    stepService: string;
    stepDateTime: string;
    stepDetails: string;
    stepConfirm: string;
    selectServicePrompt: string;
    pickDateLabel: string;
    pickTimeLabel: string;
    availableCountSuffix: string;
    noSlotsLeft: string;
    slotTakenLabel: string;
    loadingSlots: string;
    selectDateFirst: string;
    weekendNotice: string;
    timezoneNote: string;
    summaryTitle: string;
    summaryService: string;
    summaryDate: string;
    summaryTime: string;
    summaryDuration: string;
    summaryFee: string;
    notSelected: string;
    detailsHeading: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    optionalTag: string;
    backBtn: string;
    continueBtn: string;
    confirmBtn: string;
    submittingBtn: string;
    errorRequiredName: string;
    errorInvalidEmail: string;
    errorSlotConflict: string;
    errorGeneric: string;
    confirmationTitle: string;
    confirmationSubtitle: string;
    referenceLabel: string;
    copyCodeBtn: string;
    copiedCodeBtn: string;
    downloadIcsBtn: string;
    bookAnotherBtn: string;
    printBtn: string;
    timezoneLabel: string;
    recentBookingNotice: string;
  };
  process: {
    kicker: string;
    heading: string;
    subheading: string;
  };
  faq: {
    kicker: string;
    heading: string;
    subheading: string;
  };
  footer: {
    tagline: string;
    credit: string;
    adminPortal: string;
    myBookings: string;
    studioEmail: string;
    copyright: string;
  };
  drawer: {
    titleAdmin: string;
    titleClient: string;
    subtitleAdmin: string;
    subtitleClient: string;
    signInPrompt: string;
    signInBtn: string;
    signOutBtn: string;
    emptyState: string;
    loadingState: string;
    cancelAction: string;
    completeAction: string;
    reopenAction: string;
    statusAll: string;
    statusConfirmed: string;
    statusCompleted: string;
    statusCancelled: string;
    searchPlaceholder: string;
    exportCsvBtn: string;
    closeBtn: string;
    localHistoryTitle: string;
    slotConflictRestore: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    nav: {
      services: 'Services',
      results: 'Results',
      testimonials: 'Clients',
      book: 'Schedule',
      switchLang: 'العربية',
      bookCta: 'Book Session',
    },
    hero: {
      kicker: 'Digital Marketing & Creative Agency',
      headline: 'Strategic design and measurable growth, booked in minutes.',
      subheadline:
        'Nexus Studio partners with ambitious product and service teams on brand identity, high-converting campaigns, and full-funnel launches. Reserve a dedicated session directly on our live calendar.',
      primaryCta: 'Schedule a Session',
      secondaryCta: 'Explore Packages',
      studioCaption: 'San Francisco & Remote Worldwide',
      studioHours: 'Mon–Fri · 09:00–17:30 PT',
    },
    services: {
      kicker: 'Service Packages',
      heading: 'Focused engagements built around clear outcomes.',
      subheading:
        'Choose a complimentary discovery conversation or reserve a structured workshop directly with our senior partners.',
      includedLabel: 'Included deliverables',
      selectPackageCta: 'Select & Pick Time',
      selectedBadge: 'Selected',
      minutesUnit: 'min',
    },
    testimonials: {
      kicker: 'Client Stories',
      heading: 'Trusted by marketing and product leaders.',
      subheading:
        'Every engagement pairs sharp creative direction with disciplined measurement.',
    },
    booking: {
      kicker: 'Live Scheduler',
      heading: 'Reserve your time with Nexus Studio.',
      subheading:
        'Real-time availability synced directly to our studio calendar. Receive instant confirmation and an invite file right after submitting.',
      stepService: 'Service',
      stepDateTime: 'Date & Time',
      stepDetails: 'Details',
      stepConfirm: 'Confirmed',
      selectServicePrompt: 'Choose the session or package that best fits your current stage.',
      pickDateLabel: 'Select a date',
      pickTimeLabel: 'Available time slots',
      availableCountSuffix: 'open',
      noSlotsLeft: 'All slots on this date are currently reserved. Please choose another day.',
      slotTakenLabel: 'Booked',
      loadingSlots: 'Checking live availability...',
      selectDateFirst: 'Pick an available weekday on the calendar to see open times.',
      weekendNotice: 'Weekend dates are closed for studio sessions. Select Monday through Friday.',
      timezoneNote: 'Times shown in Pacific Time (PT)',
      summaryTitle: 'Booking Summary',
      summaryService: 'Service',
      summaryDate: 'Date',
      summaryTime: 'Time',
      summaryDuration: 'Duration',
      summaryFee: 'Investment',
      notSelected: 'Not selected yet',
      detailsHeading: 'Your contact details',
      fullNameLabel: 'Full name',
      fullNamePlaceholder: 'Jordan Rivera',
      emailLabel: 'Work email',
      emailPlaceholder: 'jordan@company.com',
      companyLabel: 'Company or brand',
      companyPlaceholder: 'Northbeam Cloud',
      phoneLabel: 'Phone number',
      phonePlaceholder: '+1 (415) 555-0194',
      notesLabel: 'Project goals & context',
      notesPlaceholder: 'Share what you are launching, key timelines, or current marketing challenges.',
      optionalTag: 'Optional',
      backBtn: 'Back',
      continueBtn: 'Continue',
      confirmBtn: 'Confirm Appointment',
      submittingBtn: 'Confirming...',
      errorRequiredName: 'Please enter your full name (at least 2 characters).',
      errorInvalidEmail: 'Please enter a valid email address.',
      errorSlotConflict:
        'That time slot was just reserved by another client. Please choose a different time.',
      errorGeneric: 'Unable to save your booking right now. Please try again in a moment.',
      confirmationTitle: 'Your session is confirmed.',
      confirmationSubtitle:
        'We have reserved your spot on the Nexus Studio calendar and prepared your meeting invite below.',
      referenceLabel: 'Confirmation Reference',
      copyCodeBtn: 'Copy Reference',
      copiedCodeBtn: 'Copied',
      downloadIcsBtn: 'Add to Calendar (.ics)',
      bookAnotherBtn: 'Book Another Session',
      printBtn: 'Print Summary',
      timezoneLabel: 'Time zone',
      recentBookingNotice: 'Saved in your browser history',
    },
    process: {
      kicker: 'How We Work',
      heading: 'A calm, predictable cadence from booking to launch.',
      subheading:
        'No sprawling retainers or vague timelines—every engagement follows three clear stages.',
    },
    faq: {
      kicker: 'Questions',
      heading: 'Before you reserve a slot.',
      subheading:
        'Straightforward answers about consultations, rescheduling, and global time zones.',
    },
    footer: {
      tagline: 'Thoughtful creative direction and performance marketing for modern teams.',
      credit: 'Made by Mohamed Tamer · صنع بواسطة محمد تامر',
      adminPortal: 'Studio Admin',
      myBookings: 'My Bookings',
      studioEmail: 'hello@nexusstudio.agency',
      copyright: '© 2026 Nexus Studio',
    },
    drawer: {
      titleAdmin: 'Studio Bookings',
      titleClient: 'My Appointments',
      subtitleAdmin: 'Review and manage upcoming client reservations.',
      subtitleClient: 'Sign in with Google to sync bookings across devices.',
      signInPrompt: 'Sign in with Google to view your synced appointments.',
      signInBtn: 'Sign in with Google',
      signOutBtn: 'Sign out',
      emptyState: 'No appointments found yet.',
      loadingState: 'Loading appointments...',
      cancelAction: 'Cancel',
      completeAction: 'Mark Completed',
      reopenAction: 'Restore',
      statusAll: 'All',
      statusConfirmed: 'Confirmed',
      statusCompleted: 'Completed',
      statusCancelled: 'Cancelled',
      searchPlaceholder: 'Search name, email, or reference...',
      exportCsvBtn: 'Export CSV',
      closeBtn: 'Close',
      localHistoryTitle: 'Saved on this device',
      slotConflictRestore: 'That time slot has since been booked by another client.',
    },
  },
  ar: {
    nav: {
      services: 'الخدمات',
      results: 'النتائج',
      testimonials: 'آراء العملاء',
      book: 'احجز موعدًا',
      switchLang: 'English',
      bookCta: 'احجز جلستك',
    },
    hero: {
      kicker: 'وكالة التسويق الرقمي والإبداع',
      headline: 'تصميم استراتيجي ونمو قابل للقياس، احجز جلستك خلال دقائق.',
      subheadline:
        'يتعاون نيكسوس ستوديو مع فرق المنتجات والخدمات الطموحة لبناء الهوية التجارية والحملات عالية التحويل وإطلاق المشاريع المتكاملة. اختر موعدك مباشرة من تقويمنا الحي.',
      primaryCta: 'احجز موعدًا الآن',
      secondaryCta: 'استعرض الباقات',
      studioCaption: 'سان فرانسيسكو وعن بُعد عالميًا',
      studioHours: 'الاثنين–الجمعة · 09:00–17:30 PT',
    },
    services: {
      kicker: 'باقات الخدمات',
      heading: 'برامج عمل مركزة مبنية على نتائج واضحة.',
      subheading:
        'اختر جلسة استكشاف مجانية أو احجز ورشة عمل منظمة مباشرة مع شركائنا الأوائل.',
      includedLabel: 'المخرجات المشمولة',
      selectPackageCta: 'اختر الباقة والوقت',
      selectedBadge: 'تم الاختيار',
      minutesUnit: 'دقيقة',
    },
    testimonials: {
      kicker: 'تجارب العملاء',
      heading: 'شريك موثوق لقادة التسويق وتطوير المنتجات.',
      subheading:
        'نجمع في كل مشروع بين التوجيه الإبداعي الدقيق والقياس الرقمي المنظم.',
    },
    booking: {
      kicker: 'الحجز المباشر',
      heading: 'احجز موعدك مع نيكسوس ستوديو.',
      subheading:
        'المواعيد متزامنة مباشرة مع تقويم الاستوديو. ستصلك رسالة تأكيد فورية مع ملف إضافة الموعد إلى تقويمك بعد الإرسال.',
      stepService: 'الخدمة',
      stepDateTime: 'التاريخ والوقت',
      stepDetails: 'البيانات',
      stepConfirm: 'تم التأكيد',
      selectServicePrompt: 'اختر الجلسة أو الباقة الأنسب لمرحلتك الحالية.',
      pickDateLabel: 'اختر التاريخ',
      pickTimeLabel: 'الأوقات المتاحة',
      availableCountSuffix: 'متاح',
      noSlotsLeft: 'تم حجز جميع المواعيد في هذا اليوم. يرجى اختيار يوم آخر.',
      slotTakenLabel: 'محجوز',
      loadingSlots: 'جارٍ التحقق من المواعيد المتاحة...',
      selectDateFirst: 'اختر يوم عمل متاحًا من التقويم لعرض الأوقات.',
      weekendNotice: 'عطلة نهاية الأسبوع مغلقة للجلسات. يرجى اختيار يوم من الاثنين إلى الجمعة.',
      timezoneNote: 'الأوقات معروضة بتوقيت المحيط الهادئ (PT)',
      summaryTitle: 'ملخص الحجز',
      summaryService: 'الخدمة',
      summaryDate: 'التاريخ',
      summaryTime: 'الوقت',
      summaryDuration: 'المدة',
      summaryFee: 'القيمة',
      notSelected: 'لم يُحدد بعد',
      detailsHeading: 'بيانات التواصل',
      fullNameLabel: 'الاسم الكامل',
      fullNamePlaceholder: 'أحمد المنصوري',
      emailLabel: 'البريد الإلكتروني للعمل',
      emailPlaceholder: 'name@company.com',
      companyLabel: 'الشركة أو العلامة التجارية',
      companyPlaceholder: 'شركة المدار السحابي',
      phoneLabel: 'رقم الهاتف',
      phonePlaceholder: '+966 50 000 0000',
      notesLabel: 'أهداف المشروع وتفاصيل إضافية',
      notesPlaceholder: 'شاركنا نبذة عن مشروعك والجدول الزمني المستهدف أو التحديات الحالية.',
      optionalTag: 'اختياري',
      backBtn: 'السابق',
      continueBtn: 'متابعة',
      confirmBtn: 'تأكيد الموعد',
      submittingBtn: 'جارٍ التأكيد...',
      errorRequiredName: 'يرجى إدخال الاسم الكامل (حرفان على الأقل).',
      errorInvalidEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
      errorSlotConflict: 'تم حجز هذا الوقت للتو من عميل آخر. يرجى اختيار موعد بديل.',
      errorGeneric: 'تعذر حفظ الحجز الآن. يرجى المحاولة مرة أخرى بعد لحظات.',
      confirmationTitle: 'تم تأكيد موعدك بنجاح.',
      confirmationSubtitle:
        'حجزنا لك الموعد في تقويم نيكسوس ستوديو، ويمكنك إضافة الجلسة إلى تقويمك مباشرة من الزر أدناه.',
      referenceLabel: 'رقم مرجع الحجز',
      copyCodeBtn: 'نسخ المرجع',
      copiedCodeBtn: 'تم النسخ',
      downloadIcsBtn: 'إضافة للتقويم (.ics)',
      bookAnotherBtn: 'حجز موعد آخر',
      printBtn: 'طباعة الملخص',
      timezoneLabel: 'المنطقة الزمنية',
      recentBookingNotice: 'محفوظ على هذا الجهاز',
    },
    process: {
      kicker: 'منهجية العمل',
      heading: 'وتيرة عمل هادئة وواضحة من الحجز حتى الإطلاق.',
      subheading:
        'دون تعقيد أو جداول زمنية غامضة؛ يتبع كل مشروع ثلاث مراحل محددة.',
    },
    faq: {
      kicker: 'الأسئلة الشائعة',
      heading: 'قبل حجز موعدك.',
      subheading:
        'إجابات مباشرة حول الجلسات الاستكشافية وإعادة الجدولة والمناطق الزمنية.',
    },
    footer: {
      tagline: 'توجيه إبداعي مدروس وتسويق أداء للفرق الحديثة.',
      credit: 'صنع بواسطة محمد تامر',
      adminPortal: 'لوحة الاستوديو',
      myBookings: 'مواعيدي',
      studioEmail: 'hello@nexusstudio.agency',
      copyright: '© 2026 نيكسوس ستوديو',
    },
    drawer: {
      titleAdmin: 'حجوزات الاستوديو',
      titleClient: 'مواعيدي المحجوزة',
      subtitleAdmin: 'مراجعة وإدارة الحجوزات القادمة للعملاء.',
      subtitleClient: 'سجّل الدخول بحساب Google لمزامنة مواعيدك عبر أجهزتك.',
      signInPrompt: 'سجّل الدخول باستخدام Google لعرض المواعيد المتزامنة.',
      signInBtn: 'تسجيل الدخول بـ Google',
      signOutBtn: 'تسجيل الخروج',
      emptyState: 'لا توجد حجوزات حتى الآن.',
      loadingState: 'جارٍ تحميل المواعيد...',
      cancelAction: 'إلغاء',
      completeAction: 'تمت الجلسة',
      reopenAction: 'استعادة',
      statusAll: 'الكل',
      statusConfirmed: 'مؤكد',
      statusCompleted: 'مكتمل',
      statusCancelled: 'ملغى',
      searchPlaceholder: 'ابحث بالاسم أو البريد أو المرجع...',
      exportCsvBtn: 'تصدير CSV',
      closeBtn: 'إغلاق',
      localHistoryTitle: 'محفوظة على هذا الجهاز',
      slotConflictRestore: 'تم حجز هذا الوقت لاحقًا من عميل آخر.',
    },
  },
};
