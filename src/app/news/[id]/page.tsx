import Link from "next/link";
import { Cover, Hero, Section } from "@/components/UI";
import { NEWS } from "@/data/site";

export function generateStaticParams() {
  return NEWS.map((n) => ({ id: String(n.id) }));
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = NEWS[Number(id)] || NEWS[0];

  return (
    <>
      <Hero
        title={item.title}
        subtitle={`${item.category} · تاريخ تجريبي`}
      />
      <Section>
        <Cover icon={item.icon} />
        <p>نص تجريبي لتفاصيل الخبر أو الفعالية. يُستبدل بالمحتوى المعتمد.</p>
        <Link className="b" href="/news">
          كل الأخبار
        </Link>
      </Section>
    </>
  );
}
