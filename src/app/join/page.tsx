import Icon from "@/components/Icon";
import { Hero, Section } from "@/components/UI";
import ValidatedForm, { type FormField } from "@/components/ValidatedForm";
import { CONTACT, type IconName } from "@/data/site";

const BENEFITS: { icon: IconName; title: string; desc: string }[] = [
  { icon: "eye", title: "ظهور لخدماتك", desc: "ملف تعريفي داخل الموقع." },
  { icon: "handshake", title: "فرص تعاون", desc: "تواصل مع أطراف مناسبة." },
  { icon: "users", title: "شبكة متنوعة", desc: "عشرة مجالات في مكان واحد." },
];

const STEPS = [
  "قدّم بياناتك",
  "نراجع الطلب",
  "نتفق على التعاون",
  "ننشر ملفك",
];

const FORM_FIELDS: FormField[] = [
  { label: "اسم الشركة أو مقدم الخدمة", type: "text" },
  { label: "الشخص المسؤول", type: "text" },
  { label: "رقم الهاتف", type: "tel" },
  { label: "البريد الإلكتروني", type: "email" },
  { label: "مجال النشاط", type: "text" },
  { label: "وصف الشركة والخدمات", type: "area" },
  { label: "الموقع الإلكتروني (اختياري)", type: "url", required: false },
  { label: "روابط التواصل (اختياري)", type: "text", required: false },
  { label: "رفع اللوجو (يُرسل عبر واتساب)", type: "file", required: false },
];

export default function JoinPage() {
  return (
    <>
      <Hero title="انضم كشريك" subtitle="للشركات ومقدمي الخدمات والخبراء.">
        <div className="row-actions">
          <a
            className="b au"
            href={CONTACT.whatsappUrl(CONTACT.partnerJoinMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            انضم كشريك عبر واتساب
          </a>
        </div>
      </Hero>
      <Section title="لماذا تنضم؟">
        <div className="g">
          {BENEFITS.map((item) => (
            <div key={item.title} className="c">
              <Icon name={item.icon} />
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
        <h2 style={{ marginTop: 40 }}>خطوات الانضمام</h2>
        {STEPS.map((step, idx) => (
          <div key={step} className="line">
            <span className="num">{idx + 1}</span>
            <h3>{step}</h3>
          </div>
        ))}
      </Section>
      <Section title="نموذج التقديم">
        <ValidatedForm
          fields={FORM_FIELDS}
          whatsappIntro="مرحباً رواق بيزنس، أرغب في الانضمام كشريك. هذه بياناتي:"
          submitLabel="إرسال طلب الشراكة عبر واتساب"
        />
      </Section>
    </>
  );
}
