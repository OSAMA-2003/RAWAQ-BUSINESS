export type IconName =
  | "megaphone"
  | "heart-pulse"
  | "brain"
  | "shopping-bag"
  | "scale"
  | "briefcase"
  | "code"
  | "graduation-cap"
  | "building-2"
  | "users"
  | "cpu"
  | "trending-up"
  | "handshake"
  | "rocket"
  | "calendar"
  | "newspaper"
  | "award"
  | "sparkles"
  | "eye"
  | "target"
  | "flag"
  | "gem"
  | "image"
  | "check"
  | "mail"
  | "phone"
  | "message-circle"
  | "facebook"
  | "linkedin"
  | "globe"
  | "link"
  | "landmark"
  | "book-open"
  | "printer";

export const CONTACT = {
  phone: "01070616447",
  phoneIntl: "+20 107 061 6447",
  phoneHref: "tel:+201070616447",
  whatsappNumber: "201070616447",
  facebookUrl: "https://www.facebook.com/share/1CiHvxtcjy/",
  email: "info@example.com",
  whatsappUrl(message?: string) {
    const base = `https://wa.me/${this.whatsappNumber}`;
    return message ? `${base}?text=${encodeURIComponent(message)}` : base;
  },
  partnerJoinMessage:
    "مرحباً رواق بيزنس، أرغب في الانضمام كشريك في شبكة رواق بيزنس.",
  courseJoinMessage:
    "مرحباً رواق بيزنس، أرغب في التسجيل في معسكر AI Skills: From Zero to Creator.",
};

export const NAV_ITEMS: { href: string; label: string }[] = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "من نحن" },
  { href: "/courses", label: "البرامج" },
  { href: "/partners", label: "شركاؤنا" },
  { href: "/services", label: "خدماتنا" },
  { href: "/contact", label: "تواصل معنا" },
  { href: "/join", label: "انضم كشريك" },
];

export interface Category {
  id: number;
  name: string;
  icon: IconName;
  description: string;
}

const CAT_NAMES = [
  "التسويق والإعلام",
  "الخدمات الطبية",
  "الصحة النفسية",
  "المنتجات والتجارة",
  "الاستشارات القانونية",
  "الاستشارات والأعمال",
  "التكنولوجيا والبرمجة",
  "التعليم والتدريب",
  "الهندسة والعقارات",
  "الموارد البشرية والتوظيف",
];

const CAT_ICONS: IconName[] = [
  "megaphone",
  "heart-pulse",
  "brain",
  "shopping-bag",
  "scale",
  "briefcase",
  "code",
  "graduation-cap",
  "building-2",
  "users",
];

const CAT_DESCS = [
  "حملات ومحتوى وإعلام",
  "رعاية وخدمات صحية",
  "دعم نفسي متخصص",
  "منتجات وحلول بيع",
  "عقود وأنظمة",
  "إدارة ونمو",
  "برمجيات وحلول تقنية",
  "برامج ومهارات",
  "تصميم وتنفيذ وعقار",
  "توظيف وإدارة فرق",
];

export const CATEGORIES: Category[] = CAT_NAMES.map((name, i) => ({
  id: i,
  name,
  icon: CAT_ICONS[i],
  description: CAT_DESCS[i],
}));

export interface ServiceGroup {
  title: string;
  icon: IconName;
  items: string[];
}

export interface ServiceItem {
  id: number;
  title: string;
  icon: IconName;
  image: string;
  description: string;
  groups?: ServiceGroup[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 0,
    title: "التدريب والتطوير",
    icon: "graduation-cap",
    image: "/services/training.jpg",
    description: "برامج لتنمية مهارات الأفراد والفرق.",
  },
  {
    id: 1,
    title: "الاستشارات الإدارية",
    icon: "briefcase",
    image: "/services/consulting.jpg",
    description: "مراجعة طريقة العمل وتنظيم الإدارة.",
  },
  {
    id: 2,
    title: "الحلول التسويقية",
    icon: "megaphone",
    image: "/services/marketing.jpg",
    description: "تخطيط الحملات والمحتوى والهوية.",
  },
  {
    id: 3,
    title: "التحول الرقمي",
    icon: "cpu",
    image: "/services/digital-transformation.jpg",
    description: "نقل خطوات العمل إلى أدوات رقمية.",
  },
  {
    id: 4,
    title: "تطوير الأعمال",
    icon: "trending-up",
    image: "/services/business-development.jpg",
    description: "دراسة فرص النمو والأسواق.",
  },
  {
    id: 5,
    title: "بناء الشراكات",
    icon: "handshake",
    image: "/services/partnerships.jpg",
    description: "الربط بين الأطراف المناسبة للتعاون.",
  },
  {
    id: 6,
    title: "الخدمات التعليمية والحكومية",
    icon: "landmark",
    image: "/services/education-gov.jpg",
    description:
      "تقديم ومتابعة مجموعة من الخدمات التعليمية والحكومية من خلال مكان واحد.",
    groups: [
      {
        title: "وزارة التربية والتعليم",
        icon: "building-2",
        items: [
          "الاستعلام عن النتائج.",
          "استخراج شهادات القيد.",
          "تجهيز ملفات التقديم.",
          "تحويل الطلاب بين المدارس.",
        ],
      },
      {
        title: "الجامعات والمعاهد",
        icon: "graduation-cap",
        items: [
          "خدمات تنسيق الجامعات.",
          "التسجيل بالمعاهد.",
          "استخراج بيان حالة الطالب.",
        ],
      },
      {
        title: "الخدمات البحثية والأكاديمية",
        icon: "book-open",
        items: [
          "كتابة الأبحاث العلمية.",
          "إعداد وتنسيق الأبحاث.",
          "المساعدة في تجهيز المتطلبات البحثية.",
        ],
      },
      {
        title: "خدمات الطباعة",
        icon: "printer",
        items: [
          "طباعة المستندات والأوراق.",
          "طباعة الأبحاث العلمية.",
          "طباعة ملفات التقديم.",
          "طباعة الشهادات والمستندات.",
          "تصوير المستندات.",
        ],
      },
    ],
  },
];

export interface PartnerSocialLink {
  label: string;
  url: string;
  icon: "facebook" | "linkedin" | "globe" | "link";
}

export interface PartnerItem {
  id: number;
  name: string;
  categoryId: number;
  title?: string;
  image?: string;
  imageFit?: "cover" | "contain";
  imagePosition?: string;
  imageBg?: string;
  phone?: string;
  whatsapp?: string;
  socials?: PartnerSocialLink[];
  gallery?: string[];
  galleryTitle?: string;
  summary: string;
  about: string;
  memberships?: string[];
  courses?: string[];
  sessions?: string[];
  services: string[];
  isDemo?: boolean;
}

const FEATURED_PARTNERS: PartnerItem[] = [
  {
    id: 0,
    name: "أ. شيماء أبو سديرة",
    title: "محامية بالنقض · للاستشارات القانونية",
    categoryId: 4,
    image: "/partners/shaimaa/shaimaa-legal.jpg",
    imageFit: "cover",
    imageBg: "#faf8f4",
    phone: "01018877674",
    whatsapp: "201018877674",
    summary:
      "محامية متخصصة في قضايا النقض والاستشارات القانونية وصياغة العقود وحماية الحقوق.",
    about:
      "الأستاذة شيماء أبو سديرة محامية متخصصة في قضايا النقض والاستشارات القانونية، تقدم دعماً قانونياً متكاملاً للأفراد والشركات ورواد الأعمال بدقة وسرية تامة. تساعد عملاءها على فهم موقفهم القانوني بوضوح، صياغة ومراجعة العقود، واتخاذ القرارات السليمة التي تحمي مصالحهم وحقوقهم أمام مختلف الجهات القضائية.",
    services: [
      "إعداد ومباشرة الطعون وقضايا النقض بدراسة قانونية دقيقة",
      "الاستشارات القانونية المتخصصة للأفراد والشركات ورواد الأعمال",
      "صياغة ومراجعة العقود والاتفاقيات لحفظ الحقوق وتفادي النزاعات",
      "التمثيل القانوني وإعداد المذكرات والدفاع في القضايا المختلفة",
    ],
  },

  {
    id: 2,
    name: "م. أسامة أحمد",
    title: "Software Developer & Full Stack",
    categoryId: 6,
    image: "/partners/Osama/Osama-software-logo.jpg",
    imageFit: "cover",
    imageBg: "#000000",
    phone: "01559274930",
    whatsapp: "201559274930",
    socials: [
      {
        label: "Facebook",
        url: "https://www.facebook.com/osama.ahmed.787630/",
        icon: "facebook",
      },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/osamaahmedd/",
        icon: "linkedin",
      },
      {
        label: "Portfolio",
        url: "https://osama-ahmd-portfolio.vercel.app/",
        icon: "globe",
      },
    ],
    galleryTitle: "معرض الأعمال والفعاليات",
    gallery: [
      "/partners/Osama/p1.jpg",
      "/partners/Osama/p2.jpg",
      "/partners/Osama/p3.jpg",
      "/partners/Osama/p4.jpg",
      "/partners/Osama/p5.jpg",
    ],
    summary: "مهندس برمجيات ومواقع ومدرب متخصص في تطوير تطبيقات الويب الكاملة.",
    about:
      "أسامة أحمد هو مطور برمجيات ومدرب في مجال الذكاء الاصطناعي، يمتلك خبرة تزيد عن 3 سنوات في تطوير الويب والتكنولوجيا، ويهتم بتوظيف التقنيات الحديثة والذكاء الاصطناعي في تطوير الأعمال وصناعة الفرص.\n\nخلال رحلته، عمل على تطوير العديد من المشاريع الرقمية، وشارك في تدريب وتأهيل الشباب والطلاب، ومساعدتهم على اكتساب المهارات التقنية والعملية التي يحتاجونها لمواكبة سوق العمل.\n\nكما يمتلك حضورًا في مجال صناعة المحتوى التقني، حيث وصل مجتمعه على LinkedIn إلى أكثر من 20 ألف متابع، وشارك كمتحدث في فعاليات ومبادرات تقنية، من بينها TEDx.\n\nيؤمن أسامة بأن المعرفة والمهارات لا تكتمل قيمتها إلا عندما تتحول إلى فرص حقيقية، وأن دعم المواهب وربطها بسوق العمل يمثل خطوة أساسية لبناء مجتمع أكثر تطورًا.\n\nومن خلال مشاركته في Rowaq Business، يسعى إلى المساهمة في تقديم تجربة مختلفة تدعم أصحاب الأفكار والمشروعات ومقدمي الخدمات، وتساعدهم على الظهور والتطور والوصول إلى فرص جديدة.",
    services: [
      "تطوير المواقع والتطبيقات الكاملة (Full Stack)",
      "تصميم وبناء صفحات الهبوط والمواقع التعريفية والتجارية",
      "التدريب العملي وورش العمل في البرمجة وأدوات الذكاء الاصطناعي",
    ],
  },

  {
    id: 3,
    name: "Mind",
    title: "وكالة تسويق رقمي وصناعة علامات تجارية",
    categoryId: 0,
    image: "/partners/Mind/mind-marketing-agency.jpg",
    imageFit: "cover",
    imageBg: "#120206",
    socials: [
      {
        label: "Facebook",
        url: "https://www.facebook.com/profile.php?id=61572294672248",
        icon: "facebook",
      },
      {
        label: "Linktree",
        url: "https://linktr.ee/MindMarketing1",
        icon: "link",
      },
    ],
    summary:
      "وكالة تسويق رقمي وإبداع تركز على بناء الهوية وإدارة الحملات الإعلانية لتحقيق نمو حقيقي.",
    about:
      "Mind Marketing Agency وكالة تسويق وإعلام رقمي تعتمد على فهم سلوك الجمهور وتحليل السوق لصناعة استراتيجيات تسويقية مبتكرة. تساعد الشركات ورواد الأعمال على بناء حضور قوي وزيادة المبيعات من خلال محتوى إبداعي وحملات إعلانية مدروسة ومبنية على النتائج.",
    services: [
      "إدارة حسابات التواصل الاجتماعي وصناعة المحتوى الإبداعي",
      "تخطيط وإدارة الحملات الإعلانية الممولة (Performance Marketing)",
      "بناء الهوية البصرية واستراتيجيات العلامات التجارية (Branding)",
      "دراسة السوق وتحليل المنافسين ووضع خطط النمو والتسويق",
    ],
  },
  {
    id: 4,
    name: "د. محمد تعلب",
    title: "مؤسس شركة Safety-Lifestyle",
    categoryId: 1,
    image: "/partners/Safety-lifestyle/Dr-mohamed-talab-logo.jpg",
    imageFit: "cover",
    imageBg: "#ffffff",
    phone: "01222242305",
    whatsapp: "201222242305",
    socials: [
      {
        label: "Facebook",
        url: "https://www.facebook.com/profile.php?id=61597754860726",
        icon: "facebook",
      },
    ],
    galleryTitle: "المنتجات",
    gallery: [
      "/partners/Safety-lifestyle/p1.jpg",
      "/partners/Safety-lifestyle/p2.jpg",
      "/partners/Safety-lifestyle/p3.jpg",
      "/partners/Safety-lifestyle/p4.jpg",
      "/partners/Safety-lifestyle/p5.jpg",
    ],
    summary:
      "مؤسس شركة Safety-Lifestyle للمستلزمات الطبية والمدير التنفيذي لشركة ثيتا فارما للصناعات الدوائية.",
    about:
      "الدكتور محمد تعلب هو مؤسس شركة Safety-Lifestyle للمستلزمات الطبية، والمدير التنفيذي لشركة ثيتا فارما للصناعات الدوائية وشركة جولدن الجبالي للمستلزمات الطبية (أحزمة وأربطة). يقدم حلولاً طبية ومنتجات عالية الجودة تهدف إلى تحسين جودة حياة العملاء ودعم الصحة العامة والمفاصل والغضاريف.",
    services: [],
  },
  {
    id: 1,
    name: "د. فاطمة حامد",
    title: "دكتوراه الفلسفة في أصول التربية ",
    categoryId: 2,
    image: "/partners/dr-fatma/dr-fatma.jpg",
    imageFit: "cover",
    imagePosition: "center 18%",
    imageBg: "#2e3440",
    phone: "01127376464",
    whatsapp: "201127376464",
    socials: [
      {
        label: "Facebook",
        url: "https://www.facebook.com/fatma.hamid.31",
        icon: "facebook",
      },
    ],
    summary:
      "دكتوراه الفلسفة في أصول التربية — كلية التربية جامعة سوهاج، مدربة ومحاضرة معتمدة في الصحة النفسية والإرشاد الأسري والتربوي.",
    about:
      "الدكتورة فاطمة حامد حاصلة على دكتوراه الفلسفة في أصول التربية من كلية التربية جامعة سوهاج، ومدربة ومحاضرة معتمدة في مجالات الصحة النفسية، اللايف كوتشينج، إعداد المدربين، والإرشاد الأسري والتربوي. تجمع بين الأساس الأكاديمي الرصين والتطبيق العملي في تقديم الكورسات التدريبية والجلسات الاستشارية المتخصصة للأسرة والأطفال والمراهقين.",
    memberships: [
      "دكتوراه الفلسفة في أصول التربية — كلية التربية جامعة سوهاج",
      "عضو المؤسسة المصرية للاستشارات العلمية والتربوية",
      "عضو مؤسسة الهلال الأخضر المصري للصحة النفسية",
    ],
    courses: [
      "كورسات الصحة النفسية",
      "اللايف كوتشينج (Life Coaching)",
      "إعداد المدربين (TOT)",
      "تأهيل Shadow Teacher",
      "كورسات الإرشاد الأسري والزواجي",
    ],
    sessions: [
      "جلسات الإرشاد الأسري والزواجي",
      "استشارات تربوية",
      "تعديل سلوك",
      "جلسات تنمية المهارات",
      "جلسات منتسوري",
      "جلسات لحالات الدمج الأكاديمي",
    ],
    services: [
      "كورسات الصحة النفسية واللايف كوتشينج",
      "إعداد المدربين (TOT) وتأهيل Shadow Teacher",
      "كورسات وجلسات الإرشاد الأسري والزواجي",
      "استشارات تربوية وتعديل سلوك",
      "جلسات تنمية المهارات ومنتسوري والدمج الأكاديمي",
    ],
  },
];

const DEMO_CATEGORY_IDS = [3, 5, 7, 8, 9];

const DEMO_PARTNERS: PartnerItem[] = DEMO_CATEGORY_IDS.map((categoryId, idx) => ({
  id: FEATURED_PARTNERS.length + idx,
  name: `شريك تجريبي ${idx + 1}`,
  categoryId,
  summary: "ملف تجريبي إلى حين اعتماد البيانات.",
  about: "هذا ملف تجريبي يوضح شكل صفحة الشريك.",
  services: ["خدمة أولى", "خدمة ثانية", "خدمة ثالثة"],
  isDemo: true,
}));

export const PARTNERS: PartnerItem[] = [...FEATURED_PARTNERS, ...DEMO_PARTNERS];

export const AI_COURSE = {
  title: "AI Skills: From Zero to Creator",
  image: "/courses/ai-course.jpg",
  categoryTag: "التكنولوجيا · معسكر عملي 5 أيام",
  shortDesc:
    "معسكر عملي لمدة 5 أيام تتعلم فيه البرومبت، أدوات الذكاء الاصطناعي، صناعة المحتوى، التصميم، الفيديو، وبناء المواقع.",
  subtitle: "معسكر عملي لمدة 5 أيام من الصفر إلى توظيف أدوات الذكاء الاصطناعي في مجالك وتحقيق دخل.",
  goal: "والأهم.. هتعرف إزاي توظف الأدوات دي في مجالك مهما كان تخصصك، وتستغل المهارات اللي اتعلمتها في شغلك أو تقديم خدمات وتحقيق دخل.",
  duration: "5 أيام",
  modules: [
    {
      title: "Prompt Engineering",
      desc: "إزاي تكتب برومبت صح وتوصل للنتيجة اللي محتاجها.",
    },
    {
      title: "AI Tools",
      desc: "أهم أدوات الذكاء الاصطناعي، كل أداة بتعمل إيه وإمتى تستخدمها.",
    },
    {
      title: "AI Content",
      desc: "صناعة المحتوى وكتابة السكريبتات والأفكار.",
    },
    {
      title: "AI Image & Design",
      desc: "إنشاء الصور والتصميمات الاحترافية.",
    },
    {
      title: "AI Video & Audio",
      desc: "إنتاج الفيديوهات والإعلانات وتوليد الأصوات.",
    },
    {
      title: "AI Websites",
      desc: "إنشاء مواقع إلكترونية باستخدام AI (landing page بسيطة).",
    },
  ],
  info: [
    { label: "المدة", value: "5 أيام" },
    { label: "المستوى", value: "لا يشترط خبرة سابقة" },
    { label: "الفئة المستهدفة", value: "الطلاب والخريجون والعاملون" },
    { label: "المدرب", value: "م. أسامة أحمد" },
    { label: "طريقة التدريب", value: "تُحدد لاحقاً" },
    { label: "السعر", value: "يُعلن لاحقاً" },
  ],
  note: "مش محتاج تكون مبرمج أو عندك خبرة سابقة، كل اللي محتاجه إنك تكون مستعد تتعلم وتبدأ.",
};

export const COURSE_FAQ = [
  {
    q: "هل أحتاج إلى خبرة سابقة أو معرفة بالبرمجة؟",
    a: "مش محتاج تكون مبرمج أو عندك خبرة سابقة، كل اللي محتاجه إنك تكون مستعد تتعلم وتبدأ.",
  },
  { q: "ما مدة المعسكر؟", a: "معسكر عملي لمدة 5 أيام." },
  { q: "هل توجد شهادة؟", a: "تُحدد التفاصيل لاحقاً." },
];
