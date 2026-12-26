import Link from "next/link";
import Icon from "@/components/Icon";
import { Section } from "@/components/UI";
import { CONTACT, SERVICES } from "@/data/site";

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
  const service = SERVICES.find((s) => String(s.id) === id) || SERVICES[0];
  const serviceWaUrl = CONTACT.whatsappUrl(
    `مرحباً رواق بيزنس، أرغب في الاستفسار عن خدمة: ${service.title}`
  );

  return (
    <>
      <Section dark>
        <div className="grid items-center gap-8 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="k">خدمات رواق بيزنس</p>
            <h1>{service.title}</h1>
            <p>{service.description}</p>
            <div className="row-actions">
              <a
                className="b au"
                href={serviceWaUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                استفسر عن الخدمة عبر واتساب
              </a>
              <Link className="b" href="/services">
                كل الخدمات
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-[28px] border border-gold/30 shadow-[0_22px_48px_color-mix(in_srgb,var(--g)_18%,transparent)]">
            <img
              src={service.image}
              alt={service.title}
              className="block aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </Section>

      {service.groups && service.groups.length > 0 ? (
        <Section title="تفاصيل الخدمات المتاحة">
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {service.groups.map((group, idx) => (
              <div
                key={group.title}
                className="flex h-full flex-col rounded-[26px] border border-brand/10 bg-white p-6 shadow-[0_10px_30px_color-mix(in_srgb,var(--g)_7%,transparent)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/60"
              >
                <div className="mb-4 flex items-center gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand/5 text-gold">
                    <Icon name={group.icon} className="!mb-0 h-6 w-6" />
                  </span>
                  <div>
                    <span className="block text-xs font-semibold text-gold">
                      0{idx + 1}
                    </span>
                    <h3 className="!m-0 text-xl text-brand">{group.title}</h3>
                  </div>
                </div>

                <ul className="m-0 flex flex-col gap-2.5 p-0 list-none">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[15px] leading-relaxed text-ink"
                    >
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      <Section title="المميزات">
        <div className="g">
          {FEATURES.map((item) => (
            <div key={item} className="c p-5">
              <Icon name="check" />
              <h3>{item}</h3>
            </div>
          ))}
        </div>
        <p className="mt-6">
          الفئات المستهدفة: الأفراد والطلاب ورواد الأعمال والشركات.
        </p>
      </Section>
    </>
  );
}
