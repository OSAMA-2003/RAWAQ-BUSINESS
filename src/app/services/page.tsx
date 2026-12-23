import Link from "next/link";
import { Cover, CtaSection, Hero, Section } from "@/components/UI";
import { SERVICES } from "@/data/site";

export default function ServicesPage() {
  return (
    <>
      <Hero
        title="خدماتنا"
        subtitle="نقدمها أو ننسقها عبر شبكة الشركاء حسب كل طلب."
      />
      <Section>
        <div className="g">
          {SERVICES.map((s) => (
            <Link key={s.id} className="c" href={`/services/${s.id}`}>
              <Cover icon={s.icon} />
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <b>التفاصيل ←</b>
            </Link>
          ))}
        </div>
      </Section>
      <CtaSection />
    </>
  );
}
