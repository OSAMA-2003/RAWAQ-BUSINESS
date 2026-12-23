import NewsFilter from "@/components/NewsFilter";
import { Hero, Section } from "@/components/UI";

export default function NewsPage() {
  return (
    <>
      <Hero
        title="الأخبار والفعاليات"
        subtitle="محتوى تجريبي إلى حين إضافة الأخبار الحقيقية."
      />
      <Section>
        <NewsFilter />
      </Section>
    </>
  );
}
