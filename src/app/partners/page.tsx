import PartnersExplorer from "@/components/PartnersExplorer";
import { Hero, Section } from "@/components/UI";
import { CONTACT } from "@/data/site";

export default function PartnersPage() {
  return (
    <>
      <Hero
        title="شركاؤنا"
        subtitle="شبكة من الشركاء والخبراء في مجالات متنوعة."
      >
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

      <Section title="جميع الشركاء">
        <PartnersExplorer />
      </Section>
    </>
  );
}
