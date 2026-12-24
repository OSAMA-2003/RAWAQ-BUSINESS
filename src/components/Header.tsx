"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT, NAV_ITEMS } from "@/data/site";
import MenuToggle from "@/components/MenuToggle";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {open ? (
        <button
          type="button"
          aria-label="إغلاق القائمة"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[98] bg-brand-deep/30 backdrop-blur-[3px] min-[921px]:hidden"
        />
      ) : null}

      <header className="sticky top-[env(safe-area-inset-top,0px)] z-[99] px-3 py-2.5">
        <div className="relative mx-auto flex min-h-[70px] max-w-[1140px] items-center justify-between rounded-[22px] border border-brand/10 bg-white/85 px-5 shadow-[0_12px_36px_color-mix(in_srgb,var(--g)_10%,transparent)] backdrop-blur-lg">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="shrink-0 transition-transform duration-200 hover:scale-[1.03]"
          >
            <img
              src="/logo.png"
              alt="رواق بيزنس"
              className="block h-auto w-[62px] rounded-[10px]"
            />
          </Link>

          <MenuToggle isOpen={open} toggle={() => setOpen((v) => !v)} />

          <nav
            aria-label="القائمة الرئيسية"
            className={`absolute top-[calc(100%+10px)] right-0 left-0 z-[99] flex origin-top flex-col items-stretch gap-1.5 rounded-[24px] border border-brand/10 bg-white/95 p-4 shadow-[0_26px_60px_color-mix(in_srgb,var(--g)_22%,transparent)] backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] min-[921px]:static min-[921px]:flex-row min-[921px]:items-center min-[921px]:gap-5 min-[921px]:rounded-none min-[921px]:border-0 min-[921px]:bg-transparent min-[921px]:p-0 min-[921px]:shadow-none min-[921px]:backdrop-blur-none min-[921px]:opacity-100 min-[921px]:visible min-[921px]:pointer-events-auto min-[921px]:translate-y-0 min-[921px]:scale-100 ${
              open
                ? "visible translate-y-0 scale-100 opacity-100 pointer-events-auto"
                : "invisible -translate-y-2.5 scale-[0.98] opacity-0 pointer-events-none"
            }`}
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              const isJoin = item.href === "/join";
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={
                    isJoin
                      ? "mt-1 inline-flex items-center justify-center rounded-full bg-gold px-5 py-2.5 text-center text-[15px] font-semibold text-brand-deep shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold/90 min-[921px]:mt-0 min-[921px]:px-5 min-[921px]:py-2 min-[921px]:text-[14px]"
                      : `rounded-[20px] px-4 py-3 text-right text-[15px] transition-all duration-200 min-[921px]:rounded-none min-[921px]:px-0 min-[921px]:py-1 min-[921px]:text-[14px] ${
                          active
                            ? "bg-gold/18 font-bold text-brand shadow-[inset_-3px_0_0_var(--au)] min-[921px]:bg-transparent min-[921px]:shadow-[0_3px_0_var(--au)]"
                            : "font-medium text-brand hover:-translate-x-1 hover:bg-brand/5 min-[921px]:font-normal min-[921px]:text-ink min-[921px]:hover:translate-x-0 min-[921px]:hover:bg-transparent min-[921px]:hover:text-brand"
                        }`
                  }
                >
                  {item.label}
                </Link>
              );
            })}

            <a
              href={CONTACT.whatsappUrl(CONTACT.partnerJoinMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 flex w-full items-center justify-center rounded-full bg-gold px-5 py-3 text-[15px] font-semibold text-brand-deep shadow-sm transition-transform active:scale-[0.98] min-[921px]:hidden"
            >
              تواصل مباشر عبر واتساب
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
