import { Section } from "@/components/UI";
import ValidatedForm, { type FormField } from "@/components/ValidatedForm";
import { AI_COURSE, CONTACT, COURSE_FAQ } from "@/data/site";

const FORM_FIELDS: FormField[] = [
  { label: "الاسم", type: "text" },
  { label: "رقم الهاتف", type: "tel" },
  { label: "البريد الإلكتروني", type: "email" },
  { label: "اسم الكورس (AI Skills)", type: "text" },
  { label: "رسالة إضافية (اختياري)", type: "text", required: false },
];

export default function AiCoursePage() {
  return (
    <>
      <Section dark>
        <div className="course-hero-grid">
          <div>
            <p className="k">{AI_COURSE.categoryTag}</p>
            <h1>
              <bdi>{AI_COURSE.title}</bdi>
            </h1>
            <p>{AI_COURSE.subtitle}</p>
            <div className="row-actions">
              <a
                className="b au"
                href={CONTACT.whatsappUrl(CONTACT.courseJoinMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                سجّل الآن عبر واتساب
              </a>
              <a className="b" href="#reg">
                املأ نموذج التسجيل
              </a>
            </div>
          </div>
          <div className="course-hero-poster">
            <img src={AI_COURSE.image} alt={AI_COURSE.title} />
          </div>
        </div>
      </Section>

      <Section title="أهداف المعسكر">
        <p>{AI_COURSE.goal}</p>
        <h2>محاور المعسكر وما ستتعلمه خلال 5 أيام</h2>
        {AI_COURSE.modules.map((mod, idx) => (
          <div key={mod.title} className="line">
            <span className="num">{idx + 1}</span>
            <div>
              <h3 dir="ltr" style={{ textAlign: "right" }}>
                {mod.title}
              </h3>
              <p>{mod.desc}</p>
            </div>
          </div>
        ))}

        <div className="g">
          {AI_COURSE.info.map((item) => (
            <div key={item.label} className="c">
              <p className="k">{item.label}</p>
              <h3>{item.value}</h3>
            </div>
          ))}
        </div>

        <p className="course-note">{AI_COURSE.note}</p>
      </Section>

      <Section title="أسئلة شائعة">
        {COURSE_FAQ.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </Section>

      <Section title="التسجيل">
        <div id="reg">
          <ValidatedForm
            fields={FORM_FIELDS}
            whatsappIntro="مرحباً رواق بيزنس، أرغب في التسجيل في معسكر AI Skills: From Zero to Creator. هذه بياناتي:"
            submitLabel="تأكيد التسجيل عبر واتساب"
          />
        </div>
      </Section>
    </>
  );
}
