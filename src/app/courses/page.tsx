import CoursesFilter from "@/components/CoursesFilter";
import { Hero, Section } from "@/components/UI";

export default function CoursesPage() {
  return (
    <>
      <Hero
        title="الكورسات والبرامج"
        subtitle="برامج تساعدك على تطوير مهاراتك."
      />
      <Section>
        <CoursesFilter />
      </Section>
    </>
  );
}
