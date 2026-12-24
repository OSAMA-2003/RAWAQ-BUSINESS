"use client";

interface MenuToggleProps {
  isOpen: boolean;
  toggle: () => void;
}

export default function MenuToggle({ isOpen, toggle }: MenuToggleProps) {
  return (
    <label
      className="inline-flex cursor-pointer select-none items-center justify-center rounded-xl p-1 transition-colors hover:bg-brand/5 min-[921px]:hidden"
      aria-label={isOpen ? "إغلاق القائمة" : "فتح القائمة"}
    >
      <input
        type="checkbox"
        checked={isOpen}
        onChange={toggle}
        className="sr-only"
      />
      <svg
        viewBox="0 0 32 32"
        className={`block h-10 w-10 transition-transform duration-[600ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
          isOpen ? "-rotate-45" : "rotate-0"
        }`}
        aria-hidden="true"
      >
        <path
          d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"
          fill="none"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`transition-[stroke-dasharray,stroke-dashoffset,stroke] duration-[600ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
            isOpen
              ? "stroke-gold [stroke-dasharray:20_300] [stroke-dashoffset:-32.42]"
              : "stroke-brand [stroke-dasharray:12_63] [stroke-dashoffset:0]"
          }`}
        />
        <path
          d="M7 16 27 16"
          fill="none"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`transition-[stroke] duration-300 ease-out ${
            isOpen ? "stroke-gold" : "stroke-brand"
          }`}
        />
      </svg>
    </label>
  );
}
