"use client";

import { useState } from "react";
import { NEWS } from "@/data/site";
import { NewsCard } from "@/components/UI";

const NEWS_FILTERS = ["الكل", ...NEWS.map((n) => n.category)];

export default function NewsFilter() {
  const [active, setActive] = useState("الكل");

  const filtered =
    active === "الكل" ? NEWS : NEWS.filter((n) => n.category === active);

  return (
    <>
      <div className="row-actions">
        {NEWS_FILTERS.map((f) => (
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
      <div id="nl">
        <div className="g">
          {filtered.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </>
  );
}
