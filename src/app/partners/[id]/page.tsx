import Link from "next/link";
import Icon from "@/components/Icon";
import { Cover, Hero, Section } from "@/components/UI";
import { CATEGORIES, PARTNERS } from "@/data/site";

export function generateStaticParams() {
  return PARTNERS.map((p) => ({ id: String(p.id) }));
}

export default async function PartnerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const partner = PARTNERS.find((p) => String(p.id) === id) || PARTNERS[0];
  const cat = CATEGORIES[partner.categoryId];

  const partnerWaUrl = partner.whatsapp
    ? `https://wa.me/${partner.whatsapp}?text=${encodeURIComponent(
        `مرحباً ${partner.name}، أتواصل معك عن طريق موقع رواق بيزنس.`
      )}`
    : null;
  const partnerTelUrl = partner.phone ? `tel:+2${partner.phone}` : null;

  return (
    <>
      {partner.image ? (
        <Section dark>
          <div className="partner-hero-grid">
            <div>
              <p className="k">{cat.name}</p>
              <h1>{partner.name}</h1>
              {partner.title ? (
                <p style={{ fontWeight: 600, color: "var(--h)" }}>
                  {partner.title}
                </p>
              ) : null}
              <p>{partner.summary}</p>
              <div className="row-actions">
                {partnerWaUrl ? (
                  <a
                    className="b au"
                    href={partnerWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    تواصل عبر واتساب
                  </a>
                ) : (
                  <Link className="b au" href="/contact">
                    تواصل معنا للتعاون
                  </Link>
                )}
                {partnerTelUrl && partner.phone ? (
                  <a className="b" href={partnerTelUrl}>
                    اتصال: <bdi dir="ltr">{partner.phone}</bdi>
                  </a>
                ) : (
                  <Link className="b" href="/partners">
                    كل الشركاء
                  </Link>
                )}
              </div>
            </div>
            <div className="partner-hero-media">
              <img
                src={partner.image}
                alt={partner.name}
                style={{
                  objectFit: "cover",
                  objectPosition: partner.imagePosition || "center",
                }}
              />
            </div>
          </div>
        </Section>
      ) : (
        <Hero title={partner.name} subtitle={cat.name} />
      )}

      <Section title="نبذة">
        <p>{partner.about}</p>

        {partner.memberships && partner.memberships.length > 0 ? (
          <>
            <h2 style={{ marginTop: 36 }}>المؤهلات والعضويات</h2>
            <div className="g">
              {partner.memberships.map((item) => (
                <div key={item} className="c">
                  <Icon name="award" />
                  <p style={{ margin: 0, color: "var(--h)", fontWeight: 500 }}>
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </>
        ) : null}

        {partner.courses && partner.courses.length > 0 ? (
          <>
            <h2 style={{ marginTop: 36 }}>الكورسات والبرامج التدريبية</h2>
            <div className="g">
              {partner.courses.map((item) => (
                <div key={item} className="c">
                  <Icon name="graduation-cap" />
                  <p style={{ margin: 0, color: "var(--h)", fontWeight: 500 }}>
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </>
        ) : null}

        {partner.sessions && partner.sessions.length > 0 ? (
          <>
            <h2 style={{ marginTop: 36 }}>الجلسات والاستشارات</h2>
            <div className="g">
              {partner.sessions.map((item) => (
                <div key={item} className="c">
                  <Icon name="heart-pulse" />
                  <p style={{ margin: 0, color: "var(--h)", fontWeight: 500 }}>
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </>
        ) : null}

        {!(partner.courses?.length || partner.sessions?.length) ? (
          <>
            <h2 style={{ marginTop: 36 }}>الخدمات والتخصصات</h2>
            <div className="g">
              {partner.services.map((item) => (
                <div key={item} className="c">
                  <Icon name="check" />
                  <p style={{ margin: 0, color: "var(--h)", fontWeight: 500 }}>
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </>
        ) : null}

        <h2 style={{ marginTop: 40 }}>معرض الأعمال</h2>
        <div className="g">
          {partner.image ? (
            <div className="partner-gallery-img">
              <img
                src={partner.image}
                alt={partner.name}
                style={{
                  objectFit: "cover",
                  objectPosition: partner.imagePosition || "center",
                }}
              />
            </div>
          ) : (
            [1, 2, 3].map((n) => <Cover key={n} icon="image" />)
          )}
        </div>

        <div className="row-actions" style={{ marginTop: 28 }}>
          {partnerWaUrl ? (
            <a
              className="b au"
              href={partnerWaUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              تواصل واتساب: <bdi dir="ltr">{partner.phone}</bdi>
            </a>
          ) : (
            <Link className="b" href="/contact">
              تواصل
            </Link>
          )}
          <Link className="b" href="/partners">
            عرض كل الشركاء
          </Link>
        </div>
      </Section>
    </>
  );
}
