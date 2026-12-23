import Link from "next/link";
import Icon from "@/components/Icon";
import { Hero, Section } from "@/components/UI";
import { SERVICES } from "@/data/site";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ id: String(s.id) }));
}

const FEATURES = [
  "تحديد الاحتياج قبل البدء",
  "خطة بخطوات واضحة",
  "متابعة أثناء التنفيذ",
];

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const service = SERVICES[Number(id)] || SERVICES[0];

  return (
    <>
      <Hero title={service.title} subtitle={service.description}>
        <div className="row-actions">
          <Link className="b au" href="/contact">
            استفسر عن الخدمة
          </Link>
        </div>
      </Hero>
      <Section title="المميزات">
        <div className="g">
          {FEATURES.map((item) => (
            <div key={item} className="c">
              <Icon name="check" />
              <h3>{item}</h3>
            </div>
          ))}
        </div>
        <p>الفئات المستهدفة: الأفراد ورواد الأعمال والشركات.</p>
      </Section>
    </>
  );
}
