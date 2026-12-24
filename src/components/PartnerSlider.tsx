"use client";

import Link from "next/link";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PARTNERS } from "@/data/site";
import { PartnerCard } from "@/components/UI";

const ARROW_BASE =
  "h-11 w-11 items-center justify-center rounded-full border border-brand/15 bg-white/95 text-brand shadow-[0_8px_24px_color-mix(in_srgb,var(--g)_14%,transparent)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-gold hover:bg-brand hover:text-white active:scale-95 cursor-pointer";

export default function PartnerSlider() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const slide = (dir: number) => {
    sliderRef.current?.scrollBy({ left: dir * 276, behavior: "smooth" });
  };

  return (
    <div className="relative">
      {/* Side floating arrows (desktop) */}
      <button
        type="button"
        onClick={() => slide(1)}
        aria-label="السابق"
        title="السابق"
        className={`${ARROW_BASE} absolute top-1/2 -right-3 z-10 hidden -translate-y-1/2 md:inline-flex`}
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={() => slide(-1)}
        aria-label="التالي"
        title="التالي"
        className={`${ARROW_BASE} absolute top-1/2 -left-3 z-10 hidden -translate-y-1/2 md:inline-flex`}
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Scrollable track */}
      <div className="sl no-scrollbar" id="sl" ref={sliderRef}>
        {PARTNERS.map((partner) => (
          <PartnerCard key={partner.id} partner={partner} />
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="mt-4 flex items-center">
        <Link className="b" href="/partners">
          كل الشركاء
        </Link>
      </div>
    </div>
  );
}
