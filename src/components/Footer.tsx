import Link from "next/link";
import Icon from "@/components/Icon";
import { CONTACT } from "@/data/site";

const QUICK_LINKS = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "من نحن" },
  { href: "/courses", label: "البرامج" },
  { href: "/news", label: "الأخبار والفعاليات" },
];

const ECOSYSTEM_LINKS = [
  { href: "/partners", label: "شركاؤنا" },
  { href: "/services", label: "خدماتنا" },
  { href: "/courses/ai", label: "معسكر AI Skills" },
  { href: "/join", label: "انضم كشريك" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="w">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="footer-logo-wrap">
              <img src="/logo.jpg" alt="رواق بيزنس" />
              <div>
                <h2 className="footer-title">رواق بيزنس</h2>
                <span className="footer-en" dir="ltr">
                  RAWAQ BUSINESS
                </span>
              </div>
            </Link>
            <p className="footer-desc">
              لإدارة وتطوير الأعمال. بيئة تجمع التعليم والخبرات والشراكات لمساعدة
              الأفراد والشركات على النمو وتحقيق أهدافهم.
            </p>
            <div className="row-actions" style={{ marginTop: 18 }}>
              <a
                className="b au"
                href={CONTACT.whatsappUrl(CONTACT.partnerJoinMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                انضم كشريك
              </a>
              <a
                className="footer-ghost-btn"
                href={CONTACT.whatsappUrl(CONTACT.courseJoinMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                سجّل في الكورس
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">روابط سريعة</h3>
            <ul className="footer-links">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">الخدمات والشراكات</h3>
            <ul className="footer-links">
              {ECOSYSTEM_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">تواصل معنا</h3>
            <ul className="footer-contact">
              <li>
                <a href={CONTACT.phoneHref} className="footer-contact-link">
                  <span className="footer-contact-icon">
                    <Icon name="phone" className="footer-ic" />
                  </span>
                  <bdi dir="ltr">{CONTACT.phoneIntl}</bdi>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-contact-link"
                >
                  <span className="footer-contact-icon">
                    <Icon name="message-circle" className="footer-ic" />
                  </span>
                  <span>
                    واتساب: <bdi dir="ltr">{CONTACT.phone}</bdi>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-contact-link"
                >
                  <span className="footer-contact-icon">
                    <Icon name="facebook" className="footer-ic" />
                  </span>
                  <span>صفحة رواق بيزنس على فيسبوك</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © 2026 رواق بيزنس · <bdi dir="ltr">RAWAQ BUSINESS</bdi>. جميع الحقوق
            محفوظة.
          </p>
          <div className="footer-bottom-links">
            <Link href="/courses/ai">AI Skills Bootcamp</Link>
            <span>·</span>
            <Link href="/partners">شبكة الشركاء</Link>
            <span>·</span>
            <Link href="/contact">الدعم والتواصل</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
