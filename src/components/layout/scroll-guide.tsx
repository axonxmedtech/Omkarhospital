"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface Mark {
  id: string;
  index: string;
  label: string;
  /** Position of the section along the page, 0–1. */
  at: number;
}

const BARREL = 300; // px — syringe barrel height

/** "i." -> "i", "02" -> "02" */
const fmt = (index?: string) => (index ?? "").replace(/\.$/, "");

/**
 * Hospital wayfinding while scrolling:
 * - a syringe on the right edge whose plunger and fill follow scroll progress,
 *   with a dose mark per section;
 * - a green corridor sign hanging under the header: "Now in · 02 Services", with a jump to the next section.
 * Sections opt in with `data-section` + `data-index` attributes.
 */
export function ScrollGuide() {
  const pathname = usePathname();
  const [marks, setMarks] = useState<Mark[]>([]);
  const [active, setActive] = useState(-1);

  const elsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    let els: HTMLElement[] = [];
    const docTop = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY;

    // Re-read sections from the live DOM. On client navigation the new page can
    // stream in after this effect runs, and Next keeps previously visited pages
    // mounted but hidden (display: none) — so skip invisible sections, and
    // re-collect whenever <main> changes.
    const collect = () => {
      els = Array.from(document.querySelectorAll<HTMLElement>("[data-section]")).filter(
        (el) => el.getClientRects().length > 0,
      );
      elsRef.current = els;
    };
    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight || 1;
      setMarks(
        els.map((el, i) => ({
          id: `${i}-${el.dataset.section}`,
          index: el.dataset.index ?? "",
          label: el.dataset.section ?? "",
          at: Math.min(1, Math.max(0, (docTop(el) - 120) / max)),
        })),
      );
    };
    // Current section = the last one whose top has passed 40% of the screen.
    // Position-based (not a thin observer band) so jumps and reloads mid-page work too.
    const pick = () => {
      const line = window.innerHeight * 0.4;
      let idx = -1;
      els.forEach((el, i) => {
        if (el.isConnected && el.getBoundingClientRect().top <= line) idx = i;
      });
      setActive(idx);
    };
    const refresh = () => {
      collect();
      measure();
      pick();
    };

    // rAF-throttle each handler separately so a pending scroll never swallows a refresh.
    const frames = new Set<number>();
    const throttle = (fn: () => void) => {
      let id = 0;
      return () => {
        if (id) return;
        id = requestAnimationFrame(() => {
          frames.delete(id);
          id = 0;
          fn();
        });
        frames.add(id);
      };
    };
    const onScroll = throttle(pick);
    const onChange = throttle(refresh);

    const raf = requestAnimationFrame(refresh);
    window.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(onChange);
    ro.observe(document.body);
    const mo = new MutationObserver(onChange);
    const main = document.getElementById("main");
    if (main) {
      mo.observe(main, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["style", "hidden"],
      });
    }

    return () => {
      cancelAnimationFrame(raf);
      frames.forEach(cancelAnimationFrame);
      window.removeEventListener("scroll", onScroll);
      ro.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  const goTo = (i: number) =>
    elsRef.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" });

  if (marks.length < 2) return null;
  const current = marks[active];
  const next = marks[active + 1];

  return (
    <>
      {/* ── Syringe meter (wide screens) ── */}
      <div
        aria-hidden
        className="text-forest pointer-events-none fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 min-[1400px]:block"
        style={{ "--barrel": `${BARREL}px` } as CSSProperties}
      >
        <div className="relative flex flex-col items-center">
          {/* plunger: thumb rest + rod, pushed down with progress */}
          <div className="syringe-plunger relative z-10 flex flex-col items-center">
            <div className="border-forest bg-paper h-1.5 w-7 rounded-sm border-[1.5px]" />
            <div className="bg-forest h-10 w-[3px]" />
            <div className="bg-forest h-2 w-[18px] rounded-[2px]" />
          </div>
          {/* barrel */}
          <div
            className="border-forest bg-paper/80 relative w-6 rounded-b-md border-[1.5px] backdrop-blur-sm"
            style={{ height: BARREL }}
          >
            <div className="syringe-fill bg-clay-bright/80 absolute inset-x-[3px] top-0 bottom-0 rounded-b-sm" />
            {marks.map((m, i) => (
              <span
                key={m.id}
                className={cn(
                  "absolute -left-[1.5px] h-[1.5px] transition-all duration-300",
                  i === active ? "bg-forest w-4" : "bg-forest/60 w-2.5",
                )}
                style={{ top: `${m.at * 100}%` }}
              />
            ))}
          </div>
          {/* hub + needle */}
          <div className="bg-forest h-2 w-3 rounded-b-sm" />
          <div className="bg-forest h-9 w-px" />
        </div>
      </div>

      {/* ── Corridor sign: hangs below the header like a ceiling sign; never covers content ── */}
      <nav
        aria-label="Page sections"
        aria-hidden={active <= 0 || undefined}
        className={cn(
          "bg-forest text-paper fixed inset-x-0 top-[76px] z-30 shadow-[0_10px_24px_-14px_rgba(15,46,34,0.6)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          active > 0 ? "translate-y-0" : "pointer-events-none -translate-y-full",
        )}
      >
        <div className="mx-auto flex h-10 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
          <p className="flex min-w-0 items-center gap-3">
            <span className="bg-turmeric text-forest-deep grid size-6 shrink-0 place-items-center rounded-[3px]">
              <svg
                viewBox="0 0 24 24"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                aria-hidden
              >
                <path d="M12 3v18M5 14l7 7 7-7" />
              </svg>
            </span>
            <span className="text-sage-ink hidden text-[0.62rem] font-semibold tracking-[0.22em] uppercase sm:inline">
              Now in
            </span>
            {/* key re-runs the entrance animation on every section change */}
            <span
              key={current?.id}
              className="animate-rise truncate text-[0.8rem] font-semibold tracking-[0.14em] uppercase"
            >
              <span className="text-turmeric">{fmt(current?.index)}</span>
              <span className="text-paper/40 mx-2">·</span>
              {current?.label}
            </span>
          </p>
          {next && (
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              tabIndex={active > 0 ? 0 : -1}
              className="hover:text-turmeric flex shrink-0 cursor-pointer items-center gap-2 text-[0.7rem] font-semibold tracking-[0.16em] uppercase transition-colors"
              aria-label={`Next section: ${next.label}`}
            >
              <span className="text-sage-ink hidden sm:inline">Next</span>
              <span className="hidden md:inline">{next.label}</span>
              <svg
                viewBox="0 0 20 20"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden
              >
                <path d="M10 3v13M5 11l5 5 5-5" />
              </svg>
            </button>
          )}
        </div>
      </nav>
    </>
  );
}
