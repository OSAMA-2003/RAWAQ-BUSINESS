"use client";

export default function ScrollToTop() {
  return (
    <button
      className="b au"
      id="up"
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="العودة للأعلى"
    >
      ↑
    </button>
  );
}
