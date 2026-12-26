import Link from "next/link";
import { CtaSection, Hero, Section } from "@/components/UI";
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
            <Link
              key={s.id}
              className="c group flex h-full flex-col overflow-hidden rounded-[26px] p-0"
              href={`/services/${s.id}`}
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-brand/10">
                <img
                  src={s.image}
                  alt={s.title}
                  className="block h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="mb-1.5 truncate">{s.title}</h3>
                <p className="mb-4 line-clamp-2 min-h-[3.25rem] text-sm leading-[1.625rem] text-ink">
                  {s.description}
                </p>
                <span className="mt-auto inline-flex w-full items-center justify-center rounded-full border border-brand/10 bg-brand/5 px-4 py-2 text-[13.5px] font-semibold text-brand transition-colors duration-200 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                  التفاصيل ←
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>
      <CtaSection />
    </>
  );
}
