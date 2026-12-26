import Link from "next/link";
import Icon from "@/components/Icon";
import GalleryMarquee from "@/components/GalleryMarquee";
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

  const hasGallery = partner.gallery && partner.gallery.length > 0;
  const hasServices = partner.services && partner.services.length > 0;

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

              {partner.socials && partner.socials.length > 0 ? (
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  {partner.socials.map((social) => (
                    <a
                      key={social.url}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-4 py-2 text-sm font-medium text-brand shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:bg-brand hover:text-white"
                    >
                      <Icon name={social.icon} className="!mb-0 h-4 w-4" />
                      <span dir="ltr">{social.label}</span>
                    </a>
                  ))}
                </div>
              ) : null}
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
        <div className="space-y-4 text-[16px] leading-[1.95] text-ink">
          {partner.about.split("\n\n").map((paragraph, idx) => (
            <p key={idx} className="m-0">
              {paragraph}
            </p>
          ))}
        </div>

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

        {!(partner.courses?.length || partner.sessions?.length) && hasServices ? (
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

        <h2 style={{ marginTop: 40 }}>
          {partner.galleryTitle || "معرض الأعمال"}
        </h2>

        {hasGallery ? (
          <GalleryMarquee
            images={partner.gallery!}
            altPrefix={partner.name}
          />
        ) : partner.image ? (
          <div className="g">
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
          </div>
        ) : (
          <div className="g">
            {[1, 2, 3].map((n) => (
              <Cover key={n} icon="image" />
            ))}
          </div>
        )}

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
