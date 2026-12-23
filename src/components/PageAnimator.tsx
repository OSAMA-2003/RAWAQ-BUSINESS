"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export default function PageAnimator({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    const mainEl = document.getElementById("m");
    if (!mainEl) return;

    // GSAP stagger entrance on the first section's direct children
    const ctx = gsap.context(() => {
      const heroItems = mainEl.querySelectorAll("section:first-child .w > *");
      if (heroItems.length > 0) {
        gsap.from(heroItems, {
          y: 30,
          opacity: 0,
          stagger: 0.1,
          duration: 0.6,
          clearProps: "transform,opacity",
        });
      }
    }, mainEl);

    // IntersectionObserver scroll reveal for grid items, timeline lines, bento cards
    const revealTargets = mainEl.querySelectorAll(".g > *, .line, .bento > *");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          el.classList.add("in");
          observer.unobserve(el);
          window.setTimeout(() => {
            el.classList.remove("rv", "in");
          }, 800);
        }
      });
    });

    revealTargets.forEach((el) => {
      el.classList.add("rv");
      observer.observe(el);
    });

    return () => {
      ctx.revert();
      observer.disconnect();
      revealTargets.forEach((el) => {
        el.classList.remove("rv", "in");
      });
    };
  }, [pathname]);

  return <>{children}</>;
}
