import PartnersExplorer from "@/components/PartnersExplorer";
import { Hero, Section } from "@/components/UI";
import { CATEGORIES, CONTACT } from "@/data/site";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ id: String(c.id) }));
}

export default async function PartnerCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cat = CATEGORIES[Number(id)] || CATEGORIES[0];

  return (
    <>
      <Hero title={cat.name} subtitle={cat.description}>
        <div className="row-actions">
          <a
            className="b au"
            href={CONTACT.whatsappUrl(CONTACT.partnerJoinMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            انضم كشريك
          </a>
        </div>
      </Hero>
      <Section>
        <PartnersExplorer initialCategory={String(cat.id)} />
      </Section>
    </>
  );
}
