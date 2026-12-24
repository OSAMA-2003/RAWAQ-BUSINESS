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
  return (
    <Link
      className="c partner-card group flex h-full flex-col overflow-hidden rounded-[26px] p-0 text-center"
      href={`/partners/${partner.id}`}
    >
      {partner.image ? (
        <div className="partner-media">
          <img
            src={partner.image}
            alt={partner.name}
            className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
            style={{
              objectPosition: partner.imagePosition || "center",
            }}
          />
        </div>
      ) : (
        <div className="partner-media is-icon">
          <Icon name={cat.icon} className="partner-media-ic" />
        </div>
      )}
      <div className="flex flex-1 flex-col items-center px-5 pt-4 pb-5">
        <span className="mb-2.5 inline-block rounded-full border border-gold/35 bg-gold/15 px-3 py-1 text-xs font-semibold text-brand">
          {cat.name}
        </span>
        <h3 className="mb-1.5 w-full truncate text-[1.3rem] leading-[1.4]">
          {partner.name}
        </h3>
        <p className="mb-2 h-5 w-full truncate text-[13px] font-semibold leading-5 text-brand-mid">
          {partner.title || "\u00A0"}
        </p>
        <p className="mb-4 line-clamp-2 h-[3.25rem] w-full text-sm leading-[1.625rem] text-ink">
          {partner.summary}
        </p>
        <span className="mt-auto inline-flex w-full items-center justify-center rounded-full border border-brand/10 bg-brand/5 px-4 py-2 text-[13.5px] font-semibold text-brand transition-colors duration-200 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
          عرض الملف ←
        </span>
      </div>
    </Link>
  );
}

export function CategoryGrid() {
  return (
    <div className="g">
      {CATEGORIES.map((c) => (
        <Link
          key={c.id}
          className="c flex h-full flex-col p-5"
          href={`/partners/category/${c.id}`}
        >
          <Icon name={c.icon} />
          <h3 className="truncate">{c.name}</h3>
          <p className="mb-3 line-clamp-2 min-h-[3.25rem] text-sm leading-[1.625rem]">
            {c.description}
          </p>
          <b className="mt-auto">استكشف المجال ←</b>
        </Link>
      ))}
    </div>
  );
}

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <Link className="c flex h-full flex-col p-5" href={`/news/${item.id}`}>
      <Cover icon={item.icon} />
      <p className="k truncate">{item.category} · تاريخ تجريبي</p>
      <h3 className="line-clamp-2 min-h-[2.9em]">{item.title}</h3>
      <p className="mt-auto line-clamp-2 text-sm leading-[1.625rem]">
        محتوى تجريبي يُستبدل بالخبر الحقيقي.
      </p>
    </Link>
  );
}

export function CourseCard() {
  return (
    <Link className="c flex h-full flex-col p-5" href="/courses/ai">
      <div className="course-card-media">
        <img src={AI_COURSE.image} alt={AI_COURSE.title} />
      </div>
      <p className="k truncate">{AI_COURSE.categoryTag}</p>
      <h3 dir="ltr" className="truncate">
        {AI_COURSE.title}
      </h3>
      <p className="mb-4 line-clamp-2 min-h-[3.25rem] text-sm leading-[1.625rem]">
        {AI_COURSE.shortDesc}
      </p>
      <b className="mt-auto">عرض التفاصيل ←</b>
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
