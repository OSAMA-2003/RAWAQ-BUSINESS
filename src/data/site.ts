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
  | "facebook";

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
  { href: "/news", label: "الأخبار والفعاليات" },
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

export interface ServiceItem {
  id: number;
  title: string;
  icon: IconName;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 0,
    title: "التدريب والتطوير",
    icon: "graduation-cap",
    description: "برامج لتنمية مهارات الأفراد والفرق.",
  },
  {
    id: 1,
    title: "الاستشارات الإدارية",
    icon: "briefcase",
    description: "مراجعة طريقة العمل وتنظيم الإدارة.",
  },
  {
    id: 2,
    title: "الحلول التسويقية",
    icon: "megaphone",
    description: "تخطيط الحملات والمحتوى والهوية.",
  },
  {
    id: 3,
    title: "التحول الرقمي",
    icon: "cpu",
    description: "نقل خطوات العمل إلى أدوات رقمية.",
  },
  {
    id: 4,
    title: "تطوير الأعمال",
    icon: "trending-up",
    description: "دراسة فرص النمو والأسواق.",
  },
  {
    id: 5,
    title: "بناء الشراكات",
    icon: "handshake",
    description: "الربط بين الأطراف المناسبة للتعاون.",
  },
];

export interface NewsItem {
  id: number;
  title: string;
  category: string;
  icon: IconName;
}

export const NEWS: NewsItem[] = [
  {
    id: 0,
    title: "إطلاق برنامج مهارات الذكاء الاصطناعي",
    category: "إطلاق البرامج",
    icon: "rocket",
  },
  {
    id: 1,
    title: "ورشة عمل لرواد الأعمال",
    category: "الفعاليات وورش العمل",
    icon: "calendar",
  },
  {
    id: 2,
    title: "شراكة جديدة",
    category: "الشراكات الجديدة",
    icon: "handshake",
  },
  {
    id: 3,
    title: "خبر من الشركة",
    category: "أخبار الشركة",
    icon: "newspaper",
  },
  {
    id: 4,
    title: "قصة نجاح",
    category: "قصص النجاح",
    icon: "award",
  },
];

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
    image: "/partners/shaimaa-legal.jpg",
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
    image: "/partners/Osama-software.jpg",
    imageFit: "cover",
    imageBg: "#000000",
    phone: "01559274930",
    whatsapp: "201559274930",
    summary: "مهندس برمجيات ومواقع ومدرب متخصص في تطوير تطبيقات الويب الكاملة.",
    about:
      "مهندس برمجيات ومواقع (Software Developer & Full Stack) ومدرب، يعمل على تصميم وتطوير المواقع والتطبيقات الحديثة بأعلى جودة وأداء، إلى جانب تقديم التدريب العملي وورش العمل في البرمجة وتوظيف أدوات الذكاء الاصطناعي.",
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
    image: "/partners/mind-marketing-agency.jpg",
    imageFit: "cover",
    imageBg: "#120206",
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
    title: "المدير التنفيذي لشركة ثيتا فارما ",
    categoryId: 1,
    image: "/partners/Dr-mohamed-talab.jpg",
    imageFit: "cover",
    imageBg: "#f3ece3",
    phone: "01222242305",
    whatsapp: "201222242305",
    summary:
      "المدير التنفيذي لشركة ثيتا فارما للصناعات الدوائية وشركة جولدن الجبالي للمستلزمات الطبية (أحزمة وأربطة).",
    about:
      "الدكتور محمد تعلب المدير التنفيذي لشركة ثيتا فارما للصناعات الدوائية وشركة جولدن الجبالي للمستلزمات الطبية المتخصصة في الأحزمة والأربطة الطبية. يقدم منتجات دوائية وطبيعية مبتكرة ومستلزمات طبية عالية الجودة تهدف إلى تحسين جودة حياة المرضى ودعم صحة المفاصل والغضاريف.",
    services: [
      "أقراص روماشيف (Romashif): خلاصة فوائد الرمان كمضاد للأكسدة ودعم صحة الجسم",
      "تيفولي كريم (Tivoli Cream Gel): أول كريم بسم النحل لتحسين جودة حياة مريض التهاب المفاصل المزمن وتآكل الغضاريف",
      "مستلزمات جولدن الجبالي الطبية: أحزمة وأربطة طبية متخصصة",
    ],
  },
   {
    id: 1,
    name: "د. فاطمة حامد",
    title: "دكتوراه الفلسفة في أصول التربية ",
    categoryId: 2,
    image: "/partners/dr-fatma.jpg",
    imageFit: "cover",
    imagePosition: "center 18%",
    imageBg: "#2e3440",
    phone: "01127376464",
    whatsapp: "201127376464",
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
