import Link from "next/link";
import Icon from "@/components/Icon";
import PartnerSlider from "@/components/PartnerSlider";
import {
  CategoryGrid,
  CourseCard,
  CtaSection,
  Section,
} from "@/components/UI";
import { CATEGORIES, CONTACT } from "@/data/site";

const WHY_ITEMS = [
  "تنوع مجالات التعاون",
  "التطوير المستمر",
  "علاقات وشراكات فعالة",
  "المعرفة مع التطبيق",
  "فهم احتياجات الأفراد والشركات",
];

export default function HomePage() {
  return (
    <>
      <section className="dark">
        <div className="w hero">
          <div>
            <p className="k">رواق بيزنس · لإدارة وتطوير الأعمال</p>
            <h1>
              نصنع <em>الفرص</em>، ونبني الشراكات، ونطوّر المستقبل.
            </h1>
            <p>
              نجمع بين التعليم والخبرات والشراكات لنساعد الأفراد والشركات على
              تحقيق أهدافهم.
            </p>
            <div className="row-actions">
              <Link className="b au" href="/about">
                اكتشف رواق
              </Link>
              <Link className="b" href="/courses">
                استكشف برامجنا
              </Link>
            </div>
          </div>
          <svg className="art" viewBox="0 0 400 420" aria-hidden="true">
            <path
              pathLength={1}
              d="M70 390V170L200 50l130 120v220"
              style={{ stroke: "#114930", strokeWidth: 30 }}
            />
            <path
              pathLength={1}
              d="M125 390V195l75-70 75 70v195"
              style={{
                stroke: "color-mix(in srgb, #114930 18%, transparent)",
                strokeWidth: 12,
              }}
            />
            <path
              pathLength={1}
              d="M20 350C150 310 240 220 355 55M300 62l57-9-5 60"
              style={{ stroke: "var(--au)", strokeWidth: 20 }}
            />
          </svg>
        </div>
      </section>

      <div className="mq" aria-hidden="true">
        <div>
          {[...CATEGORIES, ...CATEGORIES].map((cat, idx) => (
            <span key={`${cat.id}-${idx}`}>
              {cat.name}
              <b>◆</b>
            </span>
          ))}
        </div>
      </div>

      <Section title="من نحن">
        <div className="mt-6 grid gap-10 md:grid-cols-[1.25fr_0.75fr] md:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold text-gold">
              من سوهاج إلى مختلف أنحاء مصر
            </p>
            <h3 className="mb-4 text-[clamp(1.5rem,2.6vw,2rem)] leading-snug text-brand">
              كيان يجمع أصحاب الأفكار والخبرات وفرص النمو في مكان واحد.
            </h3>
            <p className="mb-6 max-w-2xl text-[16px] leading-[1.9] text-ink">
              نساعد رواد الأعمال وأصحاب المشروعات والمستقلين والمدربين على
              الظهور، عرض خدماتهم، وبناء علاقات مهنية تفتح أبواباً جديدة للتطور.
            </p>
            <Link className="b" href="/about">
              تعرّف علينا أكثر ←
            </Link>
          </div>

          <div className="flex flex-col gap-5">
            {[
              {
                title: "ظهور أوسع",
                desc: "اعرض خدماتك أمام الجمهور المناسب.",
              },
              {
                title: "علاقات مهنية",
                desc: "مجتمع يجمع رواد الأعمال والخبراء.",
              },
              {
                title: "فرص حقيقية",
                desc: "برامج تدريبية وشراكات للنمو.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="border-r-2 border-gold pr-4"
              >
                <h3 className="!mb-1 text-lg text-brand">{item.title}</h3>
                <p className="!m-0 text-sm text-ink">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

     

      

      <Section title="شركاؤنا في النجاح">
        <p>نخبة من الشركاء والخبراء في مجالات متنوعة.</p>
        <PartnerSlider />
      </Section>

      <Section title="الكورسات">
        <div className="g">
          <CourseCard />
        </div>
        <div className="row-actions">
          <a
            className="b au"
            href={CONTACT.whatsappUrl(CONTACT.courseJoinMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            سجّل الآن
          </a>
        </div>
      </Section>

      <Section title="اكتشف شبكة شركائنا">
        <CategoryGrid />
      </Section>


      <Section title="ماذا نقدم؟">
        <div className="bento">
          <Link className="c" href="/courses">
            <Icon name="graduation-cap" />
            <h3>التعليم والتدريب</h3>
            <p>برامج تطور مهاراتك وفق متطلبات سوق العمل.</p>
          </Link>
          <Link className="c" href="/partners">
            <Icon name="handshake" />
            <h3>الشراكات</h3>
            <p>شبكة من الشركات ومقدمي الخدمات والخبراء.</p>
          </Link>
          <Link className="c" href="/services">
            <Icon name="trending-up" />
            <h3>تطوير الأعمال</h3>
            <p>فرص تعاون تساعدك على النمو.</p>
          </Link>
        </div>
      </Section>

      <Section title="لماذا رواق بيزنس؟" dark>
        <div className="g">
          {WHY_ITEMS.map((text, idx) => (
            <div key={text} className="c">
              <span className="num">{idx + 1}</span>
              <h3>{text}</h3>
            </div>
          ))}
        </div>
      </Section>



 


      {/* <Section  title="كن جزءاً من شبكة شركائنا" dark>
        <p>هل تقدم خدمة مميزة؟ نرحب بالتعاون معك.</p>
        <a
          className="b au"
          href={CONTACT.whatsappUrl(CONTACT.partnerJoinMessage)}
          target="_blank"
          rel="noopener noreferrer"
        >
          انضم كشريك
        </a>
      </Section> */}

      <CtaSection />
    </>
  );
}
