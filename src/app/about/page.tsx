import Link from "next/link";
import Icon from "@/components/Icon";
import { CtaSection, Hero, Section } from "@/components/UI";
import { CONTACT, type IconName } from "@/data/site";

const VALUE_CARDS: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: "sparkles",
    title: "للأفراد والطلاب والخريجين",
    desc: "تدريب عملي على مهارات السوق الحقيقية — مثل الذكاء الاصطناعي — يخليك تطبّق بإيدك وتبني شغل أو خدمة تحقق لك دخل، بعيداً عن الكلام النظري الممل.",
  },
  {
    icon: "briefcase",
    title: "لرواد الأعمال وأصحاب الشركات",
    desc: "بدل ما تضيّع وقتك وميزانيتك في التجربة العشوائية، بنربطك مباشرةً بشركاء وخبراء موثوقين في البرمجة والتسويق والاستشارات والخدمات الطبية وغيرها.",
  },
  {
    icon: "handshake",
    title: "للشركات ومقدمي الخدمات",
    desc: "ملف تعريفي احترافي داخل شبكة رواق، وفرص تعاون وتكامل حقيقية مع شركاء في 10 مجالات مختلفة توصلك لعملاء ومشاريع تناسب تخصصك.",
  },
  {
    icon: "trending-up",
    title: "من الفكرة للنتيجة",
    desc: "بنشتغل بأسلوب بسيط وواضح: نفهم احتياجك الفعلي أولاً، نرشح لك المسار أو الشريك الأنسب، ونساعدك تخرج بخطوة عملية وملموسة.",
  },
];

const STORY = [
  {
    num: "01",
    title: "المعرفة اللي تشتغل في السوق",
    desc: "كتير بيتعلموا بس مش بيعرفوا يبدأوا إزاي. عشان كده بنركز على برامج ومعسكرات تطبيقية مرتبطة باحتياجات العمل الحقيقية.",
  },
  {
    num: "02",
    title: "الخبرة اللي تستحق تظهر",
    desc: "في أصحاب خبرات وشركات شاطرة فعلاً، لكنها محتاجة مساحة تجمعها بالناس اللي محتاجة خدماتها فعلاً.",
  },
  {
    num: "03",
    title: "التعاون اللي يضاعف النتيجة",
    desc: "لما المتعلم وصاحب الخبرة والشركة يلتقوا في بيئة واحدة واضحة، الكل بيكسب: فرص شغل، عملاء، وشراكات طويلة المدى.",
  },
];

const VALUES: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: "eye",
    title: "رؤيتنا",
    desc: "بناء بيئة أعمال عربية عملية يجد فيها كل طموح مهارة تطوره، وكل شركة شريكاً يساعدها على النمو.",
  },
  {
    icon: "target",
    title: "رسالتنا",
    desc: "تحويل التعلم إلى تطبيق، والخبرة إلى أثر ملموس، والعلاقات إلى شراكات حقيقية تصنع قيمة.",
  },
  {
    icon: "flag",
    title: "أهدافنا",
    desc: "تأهيل الأفراد بمهارات المستقبل، وتوسيع شبكة الشركاء في مختلف التخصصات، وفتح أبواب تعاون مثمرة.",
  },
  {
    icon: "gem",
    title: "قيمنا",
    desc: "الوضوح، الجودة، التطبيق العملي، والتعاون الذي يحقق منفعة حقيقية لكل الأطراف.",
  },
];

const WHY_RAWAQ = [
  {
    title: "تطبيق عملي مش كلام نظري",
    desc: "كل برنامج أو ورشة هدفها تخرج منها بأداة أو مشروع أو مهارة تقدر تستخدمها فوراً.",
  },
  {
    title: "10 مجالات حيوية تحت سقف واحد",
    desc: "من التكنولوجيا والتسويق إلى الاستشارات والخدمات الطبية، عشان تلاقي اللي محتاجه في مكان واحد.",
  },
  {
    title: "تواصل مباشر وسريع",
    desc: "بدون تعقيدات أو خطوات طويلة — تواصل مباشر للاستفسار، التسجيل، أو بدء شراكة جديدة.",
  },
  {
    title: "بيئة نمو متكاملة",
    desc: "تجمع بين التعليم، بناء العلاقات، وتطوير الأعمال في تجربة واحدة مترابطة.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Hero
        title="بيئة عملية تصنع فرقاً حقيقياً في شغلك ومستقبلك"
        subtitle="رواق بيزنس هو كيان يجمع أصحاب الأفكار والمشروعات ومقدمي الخدمات والخبرات في مكان واحد، بدايةً من سوهاج ووصولًا إلى مختلف أنحاء مصر."
      >
        <div className="row-actions">
          <Link className="b au" href="/courses/ai">
            استكشف معسكر الذكاء الاصطناعي
          </Link>
          <a
            className="b"
            href={CONTACT.whatsappUrl(CONTACT.partnerJoinMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            انضم كشريك
          </a>
        </div>
      </Hero>

      <Section title="من هو رواق بيزنس؟">
        <div className="rounded-[28px] border border-brand/10 bg-white p-6 shadow-[0_12px_36px_color-mix(in_srgb,var(--g)_7%,transparent)] md:p-10">
          <div className="space-y-4 text-[16.5px] leading-[2] text-ink">
            <p className="font-medium text-brand">
              رواق بيزنس هو كيان يجمع أصحاب الأفكار والمشروعات ومقدمي الخدمات
              والخبرات في مكان واحد، بهدف مساعدتهم على الظهور، والوصول إلى جمهور
              أكبر، وفتح أبواب جديدة للنمو والتطور.
            </p>
            <p>
              نؤمن إن كل شخص عنده مهارة أو خبرة أو خدمة مميزة يستحق فرصة حقيقية
              إنه يعرّف الناس بشغله ويوصل للفئة المناسبة.
            </p>
            <p>
              من هنا جاءت فكرة رواق بيزنس؛ لنوفر بيئة تجمع رواد الأعمال وأصحاب
              المشروعات والمستقلين والمدربين والاستشاريين، وتساعدهم على عرض
              خدماتهم، ومشاركة خبراتهم، وبناء علاقات مهنية، والوصول إلى فرص
              جديدة.
            </p>
            <p>
              ومن خلال خدماتنا وبرامجنا التدريبية وفعالياتنا ومبادراتنا، نسعى
              إلى دعم المواهب والمشروعات، وربط أصحاب الخدمات بالعملاء والمهتمين،
              والمساهمة في بناء مجتمع أعمال أكثر ترابطًا، بدايةً من سوهاج ووصولًا
              إلى مختلف أنحاء مصر.
            </p>
            <div className="mt-6 rounded-2xl border border-gold/40 bg-gold/10 px-5 py-4 font-semibold text-brand">
              هدفنا إن كل صاحب فكرة أو مشروع أو خدمة يلاقي الفرصة المناسبة عشان
              يظهر، وينمو، ويوصل للي يستحق يشوف شغله.
            </div>
          </div>
        </div>
      </Section>

      <Section title="القيمة اللي هتاخدها من رواق بيزنس">
        <p>سواء كنت تتعلم مهارة جديدة، تدير مشروعك، أو تبحث عن عملاء وشراكات — هتلاقي في رواق مساراً واضحاً يخدم هدفك:</p>
        <div className="g">
          {VALUE_CARDS.map((item) => (
            <div key={item.title} className="c">
              <Icon name={item.icon} />
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="قصتنا تبدأ من الحاجة إلى الربط">
        {STORY.map((item) => (
          <div key={item.num} className="line">
            <span className="num">{item.num}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </Section>

      <Section title="ما الذي يميزنا؟" dark>
        <div className="g">
          {WHY_RAWAQ.map((item, idx) => (
            <div key={item.title} className="c">
              <span className="num">{idx + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="رؤيتنا ورسالتنا وقيمنا">
        <div className="g">
          {VALUES.map((item) => (
            <div key={item.title} className="c">
              <Icon name={item.icon} />
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaSection />
    </>
  );
}
