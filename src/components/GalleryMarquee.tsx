"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface GalleryMarqueeProps {
  images: string[];
  altPrefix: string;
}

export default function GalleryMarquee({
  images,
  altPrefix,
}: GalleryMarqueeProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const track = [...images, ...images];
  const durationSeconds = Math.max(24, images.length * 6);

  const close = () => setActiveIndex(null);
  const prev = () =>
    setActiveIndex((i) =>
      i === null ? null : (i - 1 + images.length) % images.length
    );
  const next = () =>
    setActiveIndex((i) => (i === null ? null : (i + 1) % images.length));

  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") next();
      if (e.key === "ArrowRight") prev();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, images.length]);

  return (
    <>
      <div
        dir="ltr"
        className="group relative mt-6 overflow-hidden py-4"
        aria-label={altPrefix}
      >
        {/* Edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-20"
        />

        <div
          className="flex w-max items-center gap-5 animate-[gallery-marquee_var(--mq-dur)_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none"
          style={{ "--mq-dur": `${durationSeconds}s` } as React.CSSProperties}
        >
          {track.map((src, idx) => {
            const realIndex = idx % images.length;
            return (
              <button
                key={`${src}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(realIndex)}
                aria-label={`عرض صورة ${altPrefix} ${realIndex + 1}`}
                className="block shrink-0 cursor-zoom-in overflow-hidden rounded-[22px] border border-brand/10 bg-white p-0 shadow-[0_10px_28px_color-mix(in_srgb,var(--g)_9%,transparent)] transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_18px_40px_color-mix(in_srgb,var(--g)_16%,transparent)]"
              >
                <img
                  src={src}
                  alt={`${altPrefix} ${realIndex + 1}`}
                  loading="lazy"
                  className="block h-[300px] w-auto max-w-[82vw] object-contain sm:h-[360px]"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* In-site Lightbox Modal */}
      {activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`معاينة صور ${altPrefix}`}
          onClick={close}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
        >
          {/* Top bar: counter & close */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-x-4 top-4 flex items-center justify-between sm:inset-x-8 sm:top-6"
          >
            <span
              dir="ltr"
              className="rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-md"
            >
              {activeIndex + 1} / {images.length}
            </span>
            <button
              type="button"
              onClick={close}
              aria-label="إغلاق"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-colors hover:border-gold hover:bg-gold hover:text-brand-deep"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Prev arrow (right in RTL) */}
          {images.length > 1 ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="الصورة السابقة"
              className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur-md transition-colors hover:border-gold hover:bg-gold hover:text-brand-deep sm:right-6"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          ) : null}

          {/* Image */}
          <img
            src={images[activeIndex]}
            alt={`${altPrefix} ${activeIndex + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[82vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl"
          />

          {/* Next arrow (left in RTL) */}
          {images.length > 1 ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="الصورة التالية"
              className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur-md transition-colors hover:border-gold hover:bg-gold hover:text-brand-deep sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
