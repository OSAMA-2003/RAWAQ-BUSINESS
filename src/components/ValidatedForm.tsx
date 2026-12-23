"use client";

import { useState, type FormEvent } from "react";
import { CONTACT } from "@/data/site";

export interface FormField {
  label: string;
  type: "text" | "tel" | "email" | "url" | "file" | "area" | "sel";
  required?: boolean;
}

const INQUIRY_OPTIONS = [
  "استفسار عن كورس",
  "طلب تعاون أو شراكة",
  "استفسار عن الخدمات",
  "استفسار عام",
];

export default function ValidatedForm({
  fields,
  whatsappIntro,
  submitLabel = "إرسال عبر واتساب",
}: {
  fields: FormField[];
  whatsappIntro?: string;
  submitLabel?: string;
}) {
  const [errors, setErrors] = useState<string[]>(() => fields.map(() => ""));
  const [status, setStatus] = useState("");
  const [waLink, setWaLink] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    let ok = true;
    const summaryLines: string[] = [];

    const nextErrors = fields.map((field, idx) => {
      const el = form.elements.namedItem(`field-${idx}`) as
        | HTMLInputElement
        | HTMLTextAreaElement
        | HTMLSelectElement
        | null;
      if (!el) return "";
      const isRequired = field.required ?? field.type !== "file";
      const val = el.value;
      const bad =
        !el.validity.valid ||
        (isRequired && !val.trim()) ||
        (field.type === "tel" && !!val && !/^\+?[\d\s]{8,15}$/.test(val));
      if (bad) ok = false;
      if (!bad && field.type !== "file" && val.trim()) {
        summaryLines.push(`${field.label}: ${val.trim()}`);
      }
      return bad ? "أكمل هذا الحقل بشكل صحيح" : "";
    });

    setErrors(nextErrors);

    if (!ok) {
      setWaLink("");
      setStatus("راجع الحقول المشار إليها.");
      return;
    }

    const intro = whatsappIntro || "مرحباً رواق بيزنس، أرغب في التواصل معكم:";
    const message = [intro, ...summaryLines].join("\n");
    const url = CONTACT.whatsappUrl(message);
    setWaLink(url);
    setStatus("تم تجهيز رسالتك وفتح واتساب لإرسالها مباشرة.");
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      style={{ maxWidth: 640, marginTop: 24 }}
    >
      {fields.map((field, idx) => {
        const isRequired = field.required ?? field.type !== "file";
        return (
          <label key={`${field.label}-${idx}`}>
            {field.label}
            {field.type === "area" ? (
              <textarea
                name={`field-${idx}`}
                rows={4}
                required={isRequired}
              />
            ) : field.type === "sel" ? (
              <select
                name={`field-${idx}`}
                required={isRequired}
                defaultValue=""
              >
                <option value="">اختر</option>
                {INQUIRY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : (
              <input
                name={`field-${idx}`}
                type={field.type}
                required={isRequired}
                accept={field.type === "file" ? "image/*" : undefined}
              />
            )}
            <span className="er">{errors[idx]}</span>
          </label>
        );
      })}
      <button className="b au" type="submit">
        {submitLabel}
      </button>
      <p role="status">
        {status}{" "}
        {waLink ? (
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--h)", fontWeight: 700, textDecoration: "underline" }}
          >
            اضغط هنا إذا لم يفتح واتساب تلقائياً
          </a>
        ) : null}
      </p>
    </form>
  );
}
