import Icon from "@/components/Icon";
import { Hero, Section } from "@/components/UI";
import ValidatedForm, { type FormField } from "@/components/ValidatedForm";
import { CONTACT, type IconName } from "@/data/site";

const CONTACT_CARDS: {
  icon: IconName;
  title: string;
  value: string;
  href: string;
  external?: boolean;
  ltr?: boolean;
}[] = [
  {
    icon: "phone",
    title: "الهاتف",
    value: CONTACT.phoneIntl,
    href: CONTACT.phoneHref,
    ltr: true,
  },
  {
    icon: "message-circle",
    title: "واتساب",
    value: CONTACT.phone,
    href: CONTACT.whatsappUrl(),
    external: true,
    ltr: true,
  },
  {
    icon: "facebook",
    title: "فيسبوك",
    value: "صفحة رواق بيزنس الرسمية",
    href: CONTACT.facebookUrl,
    external: true,
  },
];

const FORM_FIELDS: FormField[] = [
  { label: "الاسم", type: "text" },
  { label: "رقم الهاتف", type: "tel" },
  { label: "البريد الإلكتروني", type: "email" },
  { label: "نوع الاستفسار", type: "sel" },
  { label: "الرسالة", type: "area" },
];

export default function ContactPage() {
  return (
    <>
      <Hero
        title="تواصل معنا"
        subtitle="اسأل عن برنامج أو خدمة، أو اعرض فكرة تعاون."
      />
      <Section>
        <div className="g">
          {CONTACT_CARDS.map((card) => (
            <a
              key={card.title}
              className="c"
              href={card.href}
              target={card.external ? "_blank" : undefined}
              rel={card.external ? "noopener noreferrer" : undefined}
            >
              <Icon name={card.icon} />
              <h3>{card.title}</h3>
              <bdi dir={card.ltr ? "ltr" : "auto"}>{card.value}</bdi>
            </a>
          ))}
        </div>
        <ValidatedForm
          fields={FORM_FIELDS}
          whatsappIntro="مرحباً رواق بيزنس، أرغب في التواصل معكم بخصوص استفسار:"
        />
      </Section>
    </>
  );
}
