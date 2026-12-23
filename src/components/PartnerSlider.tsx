"use client";

import Link from "next/link";
import { useRef } from "react";
import { PARTNERS } from "@/data/site";
import { PartnerCard } from "@/components/UI";

export default function PartnerSlider() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const slide = (dir: number) => {
    sliderRef.current?.scrollBy({ left: dir * 250, behavior: "smooth" });
  };

  return (
    <>
      <div className="sl" id="sl" ref={sliderRef}>
        {PARTNERS.map((partner) => (
          <PartnerCard key={partner.id} partner={partner} />
        ))}
      </div>
      <div className="row-actions">
        <button className="pill" type="button" onClick={() => slide(1)}>
          السابق
        </button>
        <button className="pill" type="button" onClick={() => slide(-1)}>
          التالي
        </button>
        <Link className="b" href="/partners">
          كل الشركاء
        </Link>
      </div>
    </>
  );
}
