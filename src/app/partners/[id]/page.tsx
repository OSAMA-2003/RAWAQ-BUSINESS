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

  return (
    <>
      {partner.image ? (
        <Section dark>
          <div className="partner-hero-grid">
            <div>
              <p className="k">{cat.name}</p>
              <h1>{partner.name}</h1>
              {partner.title ? (
                <p style={{ fontWeight: 500, color: "var(--h)" }}>
                  {partner.title}
                </p>
              ) : null}
              <p>{partner.summary}</p>
              <div className="row-actions">
                <Link className="b au" href="/contact">
                  تواصل معنا للتعاون
                </Link>
                <Link className="b" href="/partners">
                  كل الشركاء
                </Link>
              </div>
            </div>
            <div
              className={`partner-hero-media${partner.imageFit === "cover" ? " is-photo" : " is-logo"}`}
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
          </div>
        </Section>
      ) : (
        <Hero title={partner.name} subtitle={cat.name} />
      )}

      <Section title="نبذة">
        <p>{partner.about}</p>
        <h2>الخدمات والتخصصات</h2>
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

        <h2 style={{ marginTop: 40 }}>معرض الأعمال</h2>
        <div className="g">
          {partner.image ? (
            <div
              className={`partner-gallery-img${partner.imageFit === "contain" ? " is-logo" : ""}`}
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
            [1, 2, 3].map((n) => <Cover key={n} icon="image" />)
          )}
        </div>
        <p>الموقع الجغرافي والموقع الإلكتروني والحسابات: تُضاف بعد اعتماد البيانات.</p>
        <Link className="b" href="/contact">
          تواصل
        </Link>
      </Section>
    </>
  );
}
