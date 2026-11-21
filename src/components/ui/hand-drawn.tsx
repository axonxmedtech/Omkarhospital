import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Wraps words in a hand-drawn ink oval that draws itself on load,
 * like a doctor circling something on a prescription.
 */
export function Circled({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("relative inline-block whitespace-nowrap", className)}>
      {children}
      <svg
        aria-hidden
        viewBox="0 0 300 110"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-[6%] -left-[7%] h-[104%] w-[114%] overflow-visible"
      >
        <path
          d="M205 14C150 2 64 6 26 30 -4 50 4 86 60 98c62 13 170 9 214-14 30-16 28-46-4-62C232 3 160 0 120 8"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          className="text-clay-bright animate-draw"
        />
      </svg>
    </span>
  );
}

/** Four-point sparkle, hand-cut look. */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("size-5", className)} fill="currentColor">
      <path d="M12 0c.6 6.2 2.6 9.6 12 12-9.4 2.4-11.4 5.8-12 12-.6-6.2-2.6-9.6-12-12C9.4 9.6 11.4 6.2 12 0Z" />
    </svg>
  );
}

/** Soft organic blob used behind photos. */
export function Blob({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" aria-hidden className={className}>
      <path
        fill="currentColor"
        d="M318 62c48 40 70 112 52 176-18 63-75 118-142 128-67 11-144-24-180-84C12 222 18 136 64 82 110 28 196 6 248 18c25 6 48 22 70 44Z"
      />
    </svg>
  );
}
