import Link from "next/link";
import Icon from "@/components/Icon";
import {
  AI_COURSE,
  CATEGORIES,
  CONTACT,
  type IconName,
  type NewsItem,
  type PartnerItem,
} from "@/data/site";

export function Section({
  title,
  dark = false,
  children,
}: {
  title?: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className={dark ? "dark" : undefined}>
      <div className="w">
        {title ? <h2>{title}</h2> : null}
        {children}
      </div>
    </section>
  );
}

export function Hero({
  title,
  subtitle,
  children,
}: {
  title: React.ReactNode;
  subtitle: string;
  children?: React.ReactNode;
}) {
  return (
    <Section dark>
      <p className="k">رواق بيزنس</p>
      <h1>{title}</h1>
      <p>{subtitle}</p>
      {children}
    </Section>
  );
}

export function Cover({ icon }: { icon: IconName }) {
  return (
    <div className="cv">
      <Icon name={icon} className="ic" />
    </div>
  );
}

export function PartnerCard({ partner }: { partner: PartnerItem }) {
  const cat = CATEGORIES[partner.categoryId];
  const isContain = partner.imageFit === "contain";
  return (
    <Link className="c partner-card" href={`/partners/${partner.id}`}>
      {partner.image ? (
        <div
          className={`partner-media${isContain ? " is-logo" : " is-photo"}`}
          style={{ background: partner.imageBg || "#f8f9fa" }}
        >
          <img
            src={partner.image}
            alt={partner.name}
            style={{
              objectFit: partner.imageFit || "cover",
              objectPosition: "center",
            }}
          />
        </div>
      ) : (
        <div className="partner-media is-icon">
          <Icon name={cat.icon} className="partner-media-ic" />
        </div>
      )}
      <div className="partner-card-body">
        <span className="partner-badge">{cat.name}</span>
        <h3>{partner.name}</h3>
        {partner.title ? (
          <p className="partner-role">{partner.title}</p>
        ) : null}
        <p className="partner-summary">{partner.summary}</p>
        <b className="partner-cta">عرض الملف ←</b>
      </div>
    </Link>
  );
}

export function CategoryGrid() {
  return (
    <div className="g">
      {CATEGORIES.map((c) => (
        <Link key={c.id} className="c" href={`/partners/category/${c.id}`}>
          <Icon name={c.icon} />
          <h3>{c.name}</h3>
          <p>{c.description}</p>
          <b>استكشف المجال ←</b>
        </Link>
      ))}
    </div>
  );
}

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <Link className="c" href={`/news/${item.id}`}>
      <Cover icon={item.icon} />
      <p className="k">{item.category} · تاريخ تجريبي</p>
      <h3>{item.title}</h3>
      <p>محتوى تجريبي يُستبدل بالخبر الحقيقي.</p>
    </Link>
  );
}

export function CourseCard() {
  return (
    <Link className="c" href="/courses/ai">
      <div className="course-card-media">
        <img src={AI_COURSE.image} alt={AI_COURSE.title} />
      </div>
      <p className="k">{AI_COURSE.categoryTag}</p>
      <h3 dir="ltr">{AI_COURSE.title}</h3>
      <p>{AI_COURSE.shortDesc}</p>
      <b>عرض التفاصيل ←</b>
    </Link>
  );
}

export function CtaSection() {
  return (
    <Section title="لديك فكرة أو فرصة للتعاون؟">
      <p>أخبرنا عنها، أو قدّم شركتك للانضمام إلى الشبكة.</p>
      <div className="row-actions">
        <Link className="b" href="/contact">
          تواصل معنا
        </Link>
        <a
          className="b au"
          href={CONTACT.whatsappUrl(CONTACT.partnerJoinMessage)}
          target="_blank"
          rel="noopener noreferrer"
        >
          انضم كشريك
        </a>
      </div>
    </Section>
  );
}
