"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, PARTNERS } from "@/data/site";
import { PartnerCard } from "@/components/UI";

export default function PartnersExplorer({
  initialCategory = "",
}: {
  initialCategory?: string;
}) {
  const [selectedCat, setSelectedCat] = useState(initialCategory);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim();
    return PARTNERS.filter((p) => {
      const matchCat = selectedCat === "" || String(p.categoryId) === selectedCat;
      const catName = CATEGORIES[p.categoryId]?.name || "";
      const matchQuery =
        !q ||
        `${p.name} ${p.title || ""} ${p.summary} ${catName}`
          .toLowerCase()
          .includes(q.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [selectedCat, query]);

  return (
    <>
      <input
        id="q"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="ابحث بالاسم أو المجال"
        aria-label="بحث"
      />
      <div className="row-actions">
        <button
          className="pill"
          type="button"
          aria-pressed={selectedCat === ""}
          onClick={() => setSelectedCat("")}
        >
          الكل
        </button>
        {CATEGORIES.map((c) => {
          const val = String(c.id);
          return (
            <button
              key={c.id}
              className="pill"
              type="button"
              aria-pressed={selectedCat === val}
              onClick={() => setSelectedCat(val)}
            >
              {c.name}
            </button>
          );
        })}
      </div>
      <div id="pl">
        {filtered.length > 0 ? (
          <div className="g">
            {filtered.map((partner) => (
              <PartnerCard key={partner.id} partner={partner} />
            ))}
          </div>
        ) : (
          <p>لا توجد نتائج. امسح البحث أو اختر «الكل».</p>
        )}
      </div>
    </>
  );
}
