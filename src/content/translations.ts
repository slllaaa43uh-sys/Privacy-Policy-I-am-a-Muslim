export type Lang = 'ar' | 'en';

export interface TranslationSchema {
  pageTitle: string;
  brandShort: string;
  appNameFull: string;
  appNameSecondary: string;
  switchLangLabel: string;
  nav: {
    inApp: string;
    webDelete: string;
    emailRequest: string;
    dataPolicy: string;
    faq: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    packageLabel: string;
    copyPackage: string;
    copied: string;
    uploadIcon: string;
    resetIcon: string;
    iconHint: string;
    iconError: string;
    primaryCta: string;
    secondaryCta: string;
    privacyLink: string;
  };
  method1: {
    index: string;
    title: string;
    lead: string;
    securityNoteTitle: string;
    securityNoteBody: string;
    steps: {
      number: string;
      title: string;
      description: string;
      screenTitle: string;
      screenSubtitle: string;
      rows: {
        label: string;
        detail?: string;
        highlight?: 'normal' | 'active' | 'danger';
      }[];
      dialogTitle?: string;
      dialogBody?: string;
      dialogCancel?: string;
      dialogConfirm?: string;
    }[];
  };
  method2: {
    index: string;
    title: string;
    lead: string;
    signedOutTitle: string;
    signedOutBody: string;
    signInGoogle: string;
    signingIn: string;
    signOut: string;
    signedInAs: string;
    uidLabel: string;
    profileStatusLabel: string;
    profileFound: string;
    profileMissing: string;
    profileLoading: string;
    deleteBtn: string;
    reauthNeededTitle: string;
    reauthNeededBody: string;
    reauthBtn: string;
    deletingProgress: string;
    deletedTitle: string;
    deletedBody: string;
    deletedDoneBtn: string;
    fallbackTitle: string;
    fallbackBody: string;
    fallbackLink: string;
    modal: {
      step1Title: string;
      step1Body: string;
      step1List: string[];
      step1Check: string;
      step1Next: string;
      step2Title: string;
      step2Body: string;
      step2Confirm: string;
      cancel: string;
      back: string;
    };
    errors: {
      popupClosed: string;
      popupBlocked: string;
      unauthorizedDomain: string;
      permissionDenied: string;
      generic: string;
    };
  };
  method3: {
    index: string;
    title: string;
    lead: string;
    slaTitle: string;
    slaBody: string;
    emailLabel: string;
    emailPlaceholder: string;
    emailRequiredError: string;
    noteLabel: string;
    notePlaceholder: string;
    sendBtn: string;
    copyEmailBtn: string;
    copyEmailDone: string;
    copyMessageBtn: string;
    copyMessageDone: string;
    directEmailLabel: string;
    mailSubject: string;
    mailBodyPrefix: string;
    mailBodyPackage: string;
    mailBodyAccountEmail: string;
    mailBodyNote: string;
    mailBodyNoNote: string;
    mailBodyFooter: string;
  };
  dataTable: {
    index: string;
    title: string;
    lead: string;
    headers: {
      category: string;
      dataItems: string;
      action: string;
      retention: string;
    };
    rows: {
      category: string;
      statusTag: string;
      statusKind: 'deleted' | 'local' | 'retained';
      items: string[];
      action: string;
      retention: string;
    }[];
  };
  faq: {
    index: string;
    title: string;
    lead: string;
    items: {
      question: string;
      answer: string;
    }[];
  };
  footer: {
    officialTitle: string;
    packageLabel: string;
    privacyPolicy: string;
    contactEmail: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Lang, TranslationSchema> = {
  ar: {
    pageTitle: 'أنا مسلم - قرآن وأذكار | حذف الحساب والبيانات نهائياً',
    brandShort: 'أنا مسلم',
    appNameFull: 'أنا مسلم - قرآن وأذكار',
    appNameSecondary: 'Ana Muslim',
    switchLangLabel: 'English',
    nav: {
      inApp: 'من التطبيق',
      webDelete: 'حذف مباشر',
      emailRequest: 'طلب بالبريد',
      dataPolicy: 'البيانات',
      faq: 'الأسئلة',
    },
    hero: {
      kicker: 'الصفحة الرسمية لأمان البيانات وحذف الحساب',
      headline: 'حذف الحساب والبيانات نهائياً',
      subtitle:
        'توضح هذه الصفحة الطرق الرسمية المعتمدة لحذف حسابك وبياناتك الشخصية المرتبطة بتطبيق «أنا مسلم - قرآن وأذكار»، وذلك بما يتوافق تماماً مع متطلبات أمان البيانات في متجر Google Play.',
      packageLabel: 'معرّف الحزمة',
      copyPackage: 'نسخ',
      copied: 'تم النسخ',
      uploadIcon: 'تغيير الأيقونة',
      resetIcon: 'استعادة الشعار',
      iconHint: 'PNG / JPG بحد أقصى 2 ميجابايت',
      iconError: 'يرجى اختيار صورة صالحة بحجم أقل من 2 ميجابايت.',
      primaryCta: 'ابدأ الحذف المباشر',
      secondaryCta: 'خطوات الحذف من التطبيق',
      privacyLink: 'سياسة الخصوصية',
    },
    method1: {
      index: '01.',
      title: 'الطريقة الأولى: حذف الحساب من داخل التطبيق فوراً',
      lead: 'أسرع طريقة لحذف حسابك وملفك الشخصي مباشرةً دون انتظار، من خلال إعدادات تطبيق «أنا مسلم» على جهازك.',
      securityNoteTitle: 'ملاحظة أمنية مهمة',
      securityNoteBody:
        'لأسباب أمنية، قد يطلب منك النظام تسجيل الخروج ثم إعادة تسجيل الدخول بحساب Google قبل إتمام الحذف النهائي.',
      steps: [
        {
          number: '1',
          title: 'افتح الإعدادات',
          description: 'افتح تطبيق «أنا مسلم» وانتقل إلى صفحة «الإعدادات» (Settings).',
          screenTitle: 'أنا مسلم',
          screenSubtitle: 'الرئيسية · مواقيت الصلاة',
          rows: [
            { label: 'القرآن الكريم', detail: 'آخر قراءة' },
            { label: 'الأذكار اليومية', detail: 'الصباح والمساء' },
            { label: 'اتجاه القبلة', detail: 'دقة عالية' },
            { label: 'الإعدادات', detail: 'اضغط هنا', highlight: 'active' },
          ],
        },
        {
          number: '2',
          title: 'اختر الملف الشخصي',
          description: 'داخل الإعدادات، اضغط على خيار «الملف الشخصي» (Profile).',
          screenTitle: 'الإعدادات',
          screenSubtitle: 'تفضيلات التطبيق والحساب',
          rows: [
            { label: 'الملف الشخصي', detail: 'الحساب والخصوصية', highlight: 'active' },
            { label: 'تنبيهات الأذان', detail: 'مفعّل' },
            { label: 'المظهر والخطوط', detail: 'الوضع الفاتح' },
            { label: 'سياسة الخصوصية', detail: 'عرض' },
          ],
        },
        {
          number: '3',
          title: 'اضغط حذف الحساب',
          description:
            'انزل لأسفل الصفحة واضغط على الزر الأحمر «حذف الحساب نهائياً» (Delete Account Permanently).',
          screenTitle: 'الملف الشخصي',
          screenSubtitle: 'مرتبط بحساب Google',
          rows: [
            { label: 'الاسم الظاهر', detail: 'صاحب الحساب' },
            { label: 'البريد الإلكتروني', detail: 'Google Auth' },
            { label: 'تاريخ الموافقة على الخصوصية', detail: 'محفوظ' },
            { label: 'حذف الحساب نهائياً', detail: 'إجراء غير قابل للتراجع', highlight: 'danger' },
          ],
        },
        {
          number: '4',
          title: 'أكّد الحذف النهائي',
          description: 'اقرأ رسالة التأكيد ثم اضغط على «نعم، احذف الحساب» (Yes, Delete).',
          screenTitle: 'تأكيد الحذف',
          screenSubtitle: 'خطوة أخيرة',
          rows: [],
          dialogTitle: 'هل تريد حذف حسابك نهائياً؟',
          dialogBody:
            'سيتم مسح ملفك الشخصي وارتباط تسجيل الدخول بشكل فوري ولا يمكن استرجاعهما لاحقاً.',
          dialogCancel: 'إلغاء',
          dialogConfirm: 'نعم، احذف الحساب',
        },
      ],
    },
    method2: {
      index: '02.',
      title: 'الطريقة الثانية: حذف الحساب مباشرةً عبر الموقع',
      lead: 'سجّل الدخول بحساب Google المرتبط بالتطبيق نفسه لعرض بيانات حسابك وحذف ملفك الشخصي من قاعدة البيانات وحسابك من Firebase Auth فوراً.',
      signedOutTitle: 'التحقق من ملكية الحساب',
      signedOutBody:
        'يُستخدم تسجيل الدخول عبر Google للتحقق من هويتك فقط قبل تنفيذ عملية الحذف المباشر، ولا يتم حفظ أو مشاركة أي بيانات من هذه الصفحة.',
      signInGoogle: 'تسجيل الدخول بحساب Google',
      signingIn: 'جارٍ تسجيل الدخول...',
      signOut: 'تسجيل الخروج',
      signedInAs: 'تم تسجيل الدخول باسم',
      uidLabel: 'معرّف المستخدم (UID)',
      profileStatusLabel: 'حالة الملف في قاعدة البيانات',
      profileFound: 'تم العثور على مستند الملف الشخصي (users/{uid}) وجاهز للحذف.',
      profileMissing: 'لا يوجد مستند ملف شخصي محفوظ في قاعدة البيانات؛ سيتم حذف حساب المصادقة فقط.',
      profileLoading: 'جارٍ التحقق من وجود الملف الشخصي...',
      deleteBtn: 'حذف حسابي نهائياً',
      reauthNeededTitle: 'مطلوب إعادة مصادقة أمنية',
      reauthNeededBody:
        'لأسباب أمنية يشترط Firebase تسجيل دخول حديث قبل حذف الحساب. اضغط على الزر أدناه لتأكيد هويتك عبر Google ثم سيتم استكمال الحذف.',
      reauthBtn: 'إعادة تأكيد الدخول بحساب Google وإكمال الحذف',
      deletingProgress: 'جارٍ حذف البيانات وإلغاء الحساب نهائياً...',
      deletedTitle: 'تم حذف حسابك نهائياً بنجاح',
      deletedBody:
        'تمت إزالة ملفك الشخصي من قاعدة البيانات وحذف حساب تسجيل الدخول المرتبط بتطبيق «أنا مسلم». يمكنك الآن إغلاق هذه الصفحة بأمان.',
      deletedDoneBtn: 'العودة إلى بداية الصفحة',
      fallbackTitle: 'هل تعذّر الحذف المباشر؟',
      fallbackBody:
        'في حال تعذّر الحذف المباشر بسبب حاجة إعادة مصادقة أو عدم توفر الدخول، يمكنك إرسال طلب حذف فوري عبر البريد الإلكتروني أدناه.',
      fallbackLink: 'الانتقال إلى طلب الحذف عبر البريد الإلكتروني',
      modal: {
        step1Title: 'التأكيد الأول: مراجعة أثر الحذف',
        step1Body: 'أنت على وشك بدء الحذف النهائي لحسابك في تطبيق «أنا مسلم - قرآن وأذكار»:',
        step1List: [
          'حذف مستند الملف الشخصي (users/{uid}) نهائياً.',
          'حذف حساب المصادقة المرتبط بـ Firebase Auth.',
          'هذا الإجراء نهائي ولا يمكن استرجاع الحساب بعد تنفيذه.',
        ],
        step1Check: 'أفهم أن الحذف نهائي ولا يمكن التراجع عنه.',
        step1Next: 'متابعة إلى التأكيد الأخير',
        step2Title: 'التأكيد النهائي: هل أنت متأكد تماماً؟',
        step2Body:
          'بالضغط على الزر أدناه سيتم تنفيذ الحذف الفوري لحسابك وملفك الشخصي ولن يكون بالإمكان التراجع.',
        step2Confirm: 'نعم، احذف حسابي نهائياً',
        cancel: 'إلغاء',
        back: 'رجوع',
      },
      errors: {
        popupClosed: 'تم إغلاق نافذة تسجيل الدخول قبل إكمال التحقق. يمكنك المحاولة مجدداً.',
        popupBlocked: 'حظر المتصفح نافذة تسجيل الدخول المنبثقة. يرجى السماح بالنوافذ المنبثقة والمحاولة مرة أخرى.',
        unauthorizedDomain:
          'هذا النطاق غير مضاف بعد ضمن النطاقات المصرح بها في إعدادات Firebase Auth. يمكنك استخدام طريقة البريد الإلكتروني أدناه لحذف الحساب فوراً.',
        permissionDenied:
          'تعذّر حذف مستند الملف الشخصي بسبب قيود الصلاحيات الحالية. لم نفقد بياناتك؛ يرجى إرسال طلب حذف عبر البريد الإلكتروني أدناه لتنفيذه يدوياً.',
        generic:
          'حدث خطأ غير متوقع أثناء العملية. يرجى المحاولة مجدداً أو إرسال طلب حذف عبر البريد الإلكتروني أدناه.',
      },
    },
    method3: {
      index: '03.',
      title: 'الطريقة الثالثة: إرسال طلب حذف الحساب عبر البريد الإلكتروني',
      lead: 'إذا لم تتمكن من الوصول إلى التطبيق أو تعذّر الحذف المباشر، أدخل بريدك الإلكتروني المسجّل لتجهيز رسالة رسمية جاهزة للإرسال.',
      slaTitle: 'المدة المتوقعة لمعالجة الطلبات اليدوية',
      slaBody: 'يتم حذف الحساب نهائياً خلال 7 أيام كحد أقصى من تأكيد الطلب.',
      emailLabel: 'البريد الإلكتروني المسجّل في التطبيق',
      emailPlaceholder: 'example@gmail.com',
      emailRequiredError: 'يرجى إدخال عنوان بريد إلكتروني صحيح.',
      noteLabel: 'ملاحظة إضافية (اختياري)',
      notePlaceholder: 'يمكنك ذكر أي تفاصيل تساعدنا في التحقق السريع من طلبك أو إزالة تعليقات محددة...',
      sendBtn: 'إرسال طلب حذف الحساب بالبريد',
      copyEmailBtn: 'نسخ عنوان البريد الإلكتروني',
      copyEmailDone: 'تم نسخ البريد الإلكتروني',
      copyMessageBtn: 'نسخ نص الرسالة الكامل',
      copyMessageDone: 'تم نسخ نص الرسالة',
      directEmailLabel: 'البريد الإلكتروني الرسمي للطلبات',
      mailSubject: 'طلب حذف حساب نهائي - تطبيق أنا مسلم (Ana Muslim)',
      mailBodyPrefix: 'السلام عليكم ورحمة الله وبركاته،\n\nأرغب في طلب الحذف النهائي لحسابي وجميع بياناتي الشخصية المرتبطة بتطبيق «أنا مسلم - قرآن وأذكار» (Ana Muslim).',
      mailBodyPackage: 'معرّف الحزمة',
      mailBodyAccountEmail: 'البريد الإلكتروني المسجّل في التطبيق',
      mailBodyNote: 'ملاحظة إضافية',
      mailBodyNoNote: 'لا توجد ملاحظات إضافية.',
      mailBodyFooter: 'يرجى تأكيد حذف الحساب خلال المدة المحددة (7 أيام كحد أقصى).\nشكراً لكم.',
    },
    dataTable: {
      index: '04.',
      title: 'ما البيانات التي يتم حذفها وما البيانات التي قد يُحتفظ بها؟',
      lead: 'بيان شفاف ومفصل حول مصير كل فئة من البيانات عند تنفيذ طلب حذف الحساب، وفق متطلبات قسم أمان البيانات في Google Play.',
      headers: {
        category: 'فئة البيانات',
        dataItems: 'التفاصيل',
        action: 'الإجراء عند الحذف',
        retention: 'مدة الاحتفاظ',
      },
      rows: [
        {
          category: 'حساب تسجيل الدخول',
          statusTag: 'يُحذف فوراً ونهائياً',
          statusKind: 'deleted',
          items: ['ارتباط Google وحساب المصادقة في Firebase Auth'],
          action: 'حذف فوري ونهائي بمجرد تأكيد العملية',
          retention: '0 أيام',
        },
        {
          category: 'الملف الشخصي في قاعدة البيانات',
          statusTag: 'يُحذف فوراً ونهائياً',
          statusKind: 'deleted',
          items: [
            'المستند users/{uid}: الاسم الظاهر',
            'الصورة الشخصية',
            'البريد الإلكتروني',
            'تاريخ الموافقة على الخصوصية',
          ],
          action: 'حذف فوري ونهائي من خوادم قاعدة البيانات',
          retention: '0 أيام',
        },
        {
          category: 'البيانات المحلية على الجهاز فقط',
          statusTag: 'لا تُرفع للسيرفر',
          statusKind: 'local',
          items: [
            'إعدادات التطبيق ومواقيت الصلاة',
            'المفضلة والأذكار وعلامات التلاوة',
            'الصور والخلفيات المختارة',
          ],
          action: 'تُحذف بمجرد مسح بيانات التطبيق أو إلغاء تثبيته من جهازك',
          retention: 'تحت تحكمك على الجهاز',
        },
        {
          category: 'التعليقات السابقة في غرف البث المباشر',
          statusTag: 'احتفاظ مؤقت للسلامة',
          statusKind: 'retained',
          items: ['رسائل وتعليقات غرف البث المباشر السابقة'],
          action: 'تُحذف تلقائياً بشكل دوري أو يمكن طلب إزالتها يدوياً عبر البريد',
          retention: 'حتى 7 أيام',
        },
        {
          category: 'سجلات بلاغات الإساءة أو الحظر',
          statusTag: 'احتفاظ مؤقت للأمان',
          statusKind: 'retained',
          items: ['سجلات البلاغات أو الحظر الأمني إن وجدت'],
          action: 'تُحتفظ مؤقتاً للسلامة ومنع إساءة الاستخدام وتُحذف عند انتهاء الحاجة',
          retention: 'عند انتهاء الحاجة الأمنية أو القانونية',
        },
      ],
    },
    faq: {
      index: '05.',
      title: 'الأسئلة الشائعة',
      lead: 'إجابات مباشرة على أبرز الاستفسارات حول حذف الحساب واستخدام تطبيق «أنا مسلم».',
      items: [
        {
          question: 'هل يمكنني استرجاع حسابي بعد الحذف؟',
          answer:
            'لا، الحذف نهائي ولا يمكن التراجع عنه بعد تنفيذه. ستُزال بيانات ملفك الشخصي وارتباط الدخول بالكامل، ويمكنك إنشاء حساب جديد لاحقاً متى أردت.',
        },
        {
          question: 'هل حذف الحساب يؤثر على حسابي في Google نفسه؟',
          answer:
            'لا، لا يتأثر حسابك في Google بأي شكل. يُحذف فقط ارتباطك وبياناتك الشخصية المسجّلة داخل تطبيق «أنا مسلم».',
        },
        {
          question: 'هل أستطيع استخدام التطبيق دون حساب؟',
          answer:
            'نعم، القرآن الكريم ومواقيت الصلاة والأذكار واتجاه القبلة تعمل بالكامل دون الحاجة لتسجيل الدخول؛ الحساب مطلوب فقط للتعليقات المباشرة وإرسال البلاغات.',
        },
      ],
    },
    footer: {
      officialTitle: 'أنا مسلم - قرآن وأذكار · Ana Muslim',
      packageLabel: 'معرّف الحزمة',
      privacyPolicy: 'سياسة الخصوصية',
      contactEmail: 'بريد التواصل',
      copyright: 'جميع الحقوق محفوظة لتطبيق أنا مسلم',
    },
  },
  en: {
    pageTitle: 'Ana Muslim | Permanent Account & Data Deletion',
    brandShort: 'Ana Muslim',
    appNameFull: 'Ana Muslim',
    appNameSecondary: 'أنا مسلم - قرآن وأذكار',
    switchLangLabel: 'العربية',
    nav: {
      inApp: 'In-App Guide',
      webDelete: 'Web Deletion',
      emailRequest: 'Email Request',
      dataPolicy: 'Data Policy',
      faq: 'FAQ',
    },
    hero: {
      kicker: 'Official Data Safety & Account Deletion Page',
      headline: 'Permanent Account & Data Deletion',
      subtitle:
        'This official page explains every available method to permanently delete your account and personal data from the Ana Muslim (Quran & Adhkar) app, in full compliance with Google Play Console Data Safety requirements.',
      packageLabel: 'Package Name',
      copyPackage: 'Copy',
      copied: 'Copied',
      uploadIcon: 'Change Icon',
      resetIcon: 'Reset Emblem',
      iconHint: 'PNG / JPG up to 2 MB',
      iconError: 'Please choose a valid image file smaller than 2 MB.',
      primaryCta: 'Delete Directly on Web',
      secondaryCta: 'In-App Instructions',
      privacyLink: 'Privacy Policy',
    },
    method1: {
      index: '01.',
      title: 'Method 1: Instant In-App Account Deletion',
      lead: 'The fastest way to delete your account and profile immediately without waiting, directly from the Ana Muslim app settings.',
      securityNoteTitle: 'Security Notice',
      securityNoteBody:
        'For security reasons, the system may ask you to sign out and sign back in with your Google account before completing permanent deletion.',
      steps: [
        {
          number: '1',
          title: 'Open Settings',
          description: 'Open the Ana Muslim app and go to the Settings screen.',
          screenTitle: 'Ana Muslim',
          screenSubtitle: 'Home · Prayer Times',
          rows: [
            { label: 'Holy Quran', detail: 'Last read' },
            { label: 'Daily Adhkar', detail: 'Morning & evening' },
            { label: 'Qibla Direction', detail: 'Compass' },
            { label: 'Settings', detail: 'Tap here', highlight: 'active' },
          ],
        },
        {
          number: '2',
          title: 'Open Profile',
          description: 'Inside Settings, tap on Profile to manage your account.',
          screenTitle: 'Settings',
          screenSubtitle: 'App preferences & account',
          rows: [
            { label: 'Profile', detail: 'Account & privacy', highlight: 'active' },
            { label: 'Adhan Alerts', detail: 'Enabled' },
            { label: 'Theme & Fonts', detail: 'Light mode' },
            { label: 'Privacy Policy', detail: 'View' },
          ],
        },
        {
          number: '3',
          title: 'Tap Delete Account',
          description:
            'Scroll to the bottom of the Profile screen and tap the red "Delete Account Permanently" button.',
          screenTitle: 'Profile',
          screenSubtitle: 'Linked with Google',
          rows: [
            { label: 'Display Name', detail: 'Account holder' },
            { label: 'Email Address', detail: 'Google Auth' },
            { label: 'Privacy Consent Date', detail: 'Saved' },
            { label: 'Delete Account Permanently', detail: 'Irreversible action', highlight: 'danger' },
          ],
        },
        {
          number: '4',
          title: 'Confirm Deletion',
          description: 'Read the confirmation dialog carefully, then tap "Yes, Delete".',
          screenTitle: 'Confirm Deletion',
          screenSubtitle: 'Final step',
          rows: [],
          dialogTitle: 'Permanently delete your account?',
          dialogBody:
            'Your profile document and sign-in link will be permanently erased and cannot be recovered.',
          dialogCancel: 'Cancel',
          dialogConfirm: 'Yes, Delete',
        },
      ],
    },
    method2: {
      index: '02.',
      title: 'Method 2: Direct Web Deletion via Google Sign-In',
      lead: 'Sign in with the same Google account linked to the app to view your profile details and permanently delete your /users/{uid} record and Firebase Auth account directly.',
      signedOutTitle: 'Verify Account Ownership',
      signedOutBody:
        'Google Sign-In is used solely to verify your identity prior to executing permanent deletion. This page stores no analytics or tracking data.',
      signInGoogle: 'Sign in with Google',
      signingIn: 'Signing in...',
      signOut: 'Sign Out',
      signedInAs: 'Signed in as',
      uidLabel: 'User ID (UID)',
      profileStatusLabel: 'Database Profile Status',
      profileFound: 'Profile document (users/{uid}) found and ready for deletion.',
      profileMissing: 'No database profile document found; only the Firebase Auth account will be deleted.',
      profileLoading: 'Checking for profile document...',
      deleteBtn: 'Delete My Account Permanently',
      reauthNeededTitle: 'Recent Re-authentication Required',
      reauthNeededBody:
        'For security reasons, Firebase requires a fresh Google sign-in before deleting your account. Click below to re-verify and finish deletion.',
      reauthBtn: 'Re-authenticate with Google & Delete',
      deletingProgress: 'Deleting profile data and removing account...',
      deletedTitle: 'Your Account Has Been Permanently Deleted',
      deletedBody:
        'Your profile document has been removed from the database and your Ana Muslim authentication account has been deleted. You may safely close this page.',
      deletedDoneBtn: 'Back to Top',
      fallbackTitle: 'Unable to delete directly on the web?',
      fallbackBody:
        'If direct deletion cannot be completed due to required re-authentication or sign-in restrictions, please submit an immediate deletion request via email below.',
      fallbackLink: 'Go to Email Deletion Request',
      modal: {
        step1Title: 'Step 1 of 2: Review Deletion Impact',
        step1Body: 'You are about to permanently delete your Ana Muslim account:',
        step1List: [
          'Your profile document (users/{uid}) will be permanently removed.',
          'Your Firebase Auth login account will be permanently deleted.',
          'This action cannot be undone or recovered.',
        ],
        step1Check: 'I understand that deletion is permanent and irreversible.',
        step1Next: 'Continue to Final Confirmation',
        step2Title: 'Step 2 of 2: Final Confirmation',
        step2Body:
          'Clicking the button below will immediately delete your account and profile document permanently.',
        step2Confirm: 'Yes, Delete My Account Now',
        cancel: 'Cancel',
        back: 'Back',
      },
      errors: {
        popupClosed: 'The sign-in popup was closed before finishing verification. Please try again.',
        popupBlocked: 'Your browser blocked the sign-in popup. Please allow popups and try again.',
        unauthorizedDomain:
          'This domain is not yet allowlisted in Firebase Auth settings. Please use the Email Deletion Request below for immediate processing.',
        permissionDenied:
          'Could not delete the database profile document due to permission rules. Please send an email deletion request below so we can remove it promptly.',
        generic:
          'An unexpected error occurred during the operation. Please try again or send an email deletion request below.',
      },
    },
    method3: {
      index: '03.',
      title: 'Method 3: Request Account Deletion via Email',
      lead: 'If you cannot access the app or complete direct web deletion, enter your registered email address below to prepare a pre-filled deletion request email.',
      slaTitle: 'Expected Processing Time for Manual Requests',
      slaBody: 'Your account will be permanently deleted within a maximum of 7 days from request confirmation.',
      emailLabel: 'Registered App Email Address',
      emailPlaceholder: 'you@example.com',
      emailRequiredError: 'Please enter a valid email address.',
      noteLabel: 'Additional Note (Optional)',
      notePlaceholder: 'Include any helpful details or specific live-room comments you want manually removed...',
      sendBtn: 'Send Deletion Request via Email',
      copyEmailBtn: 'Copy Email Address',
      copyEmailDone: 'Email Copied',
      copyMessageBtn: 'Copy Full Email Text',
      copyMessageDone: 'Message Copied',
      directEmailLabel: 'Official Deletion & Support Email',
      mailSubject: 'Permanent Account Deletion Request - Ana Muslim',
      mailBodyPrefix:
        'Hello Ana Muslim Support Team,\n\nI would like to request the permanent deletion of my account and all associated personal data for the Ana Muslim app.',
      mailBodyPackage: 'Package Name',
      mailBodyAccountEmail: 'Registered App Email',
      mailBodyNote: 'Additional Note',
      mailBodyNoNote: 'None provided.',
      mailBodyFooter: 'Please confirm once my account deletion is complete (within 7 days max).\nThank you.',
    },
    dataTable: {
      index: '04.',
      title: 'What Data Is Deleted and What May Be Retained?',
      lead: 'A clear breakdown of how each category of data is handled upon account deletion, in compliance with Google Play Data Safety guidelines.',
      headers: {
        category: 'Data Category',
        dataItems: 'Details',
        action: 'Action Upon Deletion',
        retention: 'Retention Period',
      },
      rows: [
        {
          category: 'Sign-In Account',
          statusTag: 'Deleted Immediately',
          statusKind: 'deleted',
          items: ['Google link & Firebase Auth authentication record'],
          action: 'Immediately and permanently deleted upon confirmation',
          retention: '0 days',
        },
        {
          category: 'Database User Profile',
          statusTag: 'Deleted Immediately',
          statusKind: 'deleted',
          items: [
            'users/{uid}: Display name',
            'Profile photo',
            'Email address',
            'Privacy policy consent date',
          ],
          action: 'Immediately and permanently erased from Firestore database',
          retention: '0 days',
        },
        {
          category: 'Local Device Data Only',
          statusTag: 'Never Uploaded',
          statusKind: 'local',
          items: [
            'App settings & prayer times',
            'Favorites, adhkar & reading bookmarks',
            'Selected images and wallpapers',
          ],
          action: 'Removed automatically when clearing app data or uninstalling the app',
          retention: 'On your device only',
        },
        {
          category: 'Past Live-Room Comments',
          statusTag: 'Temporarily Retained',
          statusKind: 'retained',
          items: ['Previous messages posted in live broadcast rooms'],
          action: 'Periodically auto-deleted, or removed manually upon email request',
          retention: 'Up to 7 days',
        },
        {
          category: 'Abuse Report & Ban Logs',
          statusTag: 'Safety Retention',
          statusKind: 'retained',
          items: ['Abuse reports or moderation/ban records, if any exist'],
          action: 'Temporarily kept for safety & abuse prevention, then erased once no longer needed',
          retention: 'Until security or legal need ends',
        },
      ],
    },
    faq: {
      index: '05.',
      title: 'Frequently Asked Questions',
      lead: 'Clear answers to common questions about deleting your account and using Ana Muslim.',
      items: [
        {
          question: 'Can I recover my account after deletion?',
          answer:
            'No. Account deletion is permanent and cannot be undone. Your profile record and authentication link are erased completely. You may create a new account at any time in the future.',
        },
        {
          question: 'Does deleting my account affect my Google account?',
          answer:
            'No. Your Google account remains completely unaffected. Only your link and personal profile data inside the Ana Muslim app are deleted.',
        },
        {
          question: 'Can I use the app without an account?',
          answer:
            'Yes. The Holy Quran, prayer times, adhkar, and Qibla compass all work fully without signing in. An account is only required to post live-room comments or submit reports.',
        },
      ],
    },
    footer: {
      officialTitle: 'Ana Muslim · أنا مسلم - قرآن وأذكار',
      packageLabel: 'Package Name',
      privacyPolicy: 'Privacy Policy',
      contactEmail: 'Contact Email',
      copyright: 'All rights reserved — Ana Muslim',
    },
  },
};
