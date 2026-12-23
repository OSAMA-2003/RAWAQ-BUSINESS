"use client";

export default function ScrollToRegButton({
  targetId = "reg",
  label = "سجّل الآن",
}: {
  targetId?: string;
  label?: string;
}) {
  return (
    <button
      className="b au"
      type="button"
      onClick={() =>
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" })
      }
    >
      {label}
    </button>
  );
}
