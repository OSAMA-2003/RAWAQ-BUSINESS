"use client";

import { useState } from "react";
import { CourseCard } from "@/components/UI";

const FILTERS = ["الكل", "التكنولوجيا", "الأعمال"];

export default function CoursesFilter() {
  const [active, setActive] = useState("الكل");

  return (
    <>
      <div className="row-actions">
        {FILTERS.map((f) => (
          <button
            key={f}
            className="pill"
            type="button"
            aria-pressed={active === f}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div id="cl">
        {active === "الأعمال" ? (
          <p>لا توجد برامج في هذا التصنيف بعد.</p>
        ) : (
          <div className="g">
            <CourseCard />
          </div>
        )}
      </div>
    </>
  );
}
