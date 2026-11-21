import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-8", className)}>{children}</div>;
}

/**
 * Editorial section heading: a numbered margin note and a large display title.
 * e.g.  (02) ───  Services
 */
export function SectionHeading({
  index,
  label,
  title,
  intro,
  tone = "paper",
  id,
}: {
  index: string;
  label: string;
  title: ReactNode;
  intro?: string;
  tone?: "paper" | "forest";
  id?: string;
}) {
  const light = tone === "forest";
  return (
    <div
      data-section={label}
      data-index={index}
      className="rise-on-scroll grid scroll-mt-32 gap-6 md:grid-cols-[12rem_1fr] md:gap-10"
    >
      <p
        className={cn(
          "flex items-center gap-3 pt-3 text-sm font-semibold tracking-[0.18em] uppercase",
          light ? "text-turmeric" : "text-clay",
        )}
      >
        <span className="font-display text-base tracking-normal normal-case italic">({index})</span>
        <Blip className={light ? "text-turmeric" : "text-clay-bright"} />
        {label}
      </p>
      <div>
        <h2
          id={id}
          className={cn(
            "max-w-3xl text-4xl leading-[1.05] sm:text-5xl lg:text-6xl",
            light && "text-paper",
          )}
        >
          {title}
        </h2>
        {intro && (
          <p className={cn("mt-5 max-w-[58ch] text-lg", light ? "text-sage-ink" : "text-ink-soft")}>
            {intro}
          </p>
        )}
      </div>
    </div>
  );
}

/** Inner-page header: oversized title set on a ruled "letterhead" with a page number. */
export function PageHeader({
  index,
  title,
  intro,
}: {
  index: string;
  title: ReactNode;
  intro?: string;
}) {
  return (
    <div data-section="Overview" data-index="00" className="border-line border-b">
      <Container className="grid gap-8 pt-14 pb-12 sm:pt-20 md:grid-cols-[1fr_auto] md:items-end">
        <div className="animate-rise">
          <p className="text-clay mb-5 text-sm font-semibold tracking-[0.18em] uppercase">
            <span className="font-display tracking-normal normal-case italic">({index})</span>
            <span className="bg-clay-bright/60 mx-3 inline-block h-px w-8 align-middle" />
            Omkar Hospital
          </p>
          <h1 className="text-5xl leading-[0.95] sm:text-7xl lg:text-8xl">{title}</h1>
        </div>
        {intro && (
          <p className="text-ink-soft animate-rise max-w-sm text-lg [animation-delay:150ms] md:pb-2">
            {intro}
          </p>
        )}
      </Container>
    </div>
  );
}

/** Tiny heartbeat blip that draws itself as its section scrolls in. */
function Blip({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 16"
      aria-hidden
      className={cn("blip-on-scroll h-4 w-12 shrink-0", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M0 9h14l3-4 3 4h3l3-8 4 14 3-6h15" pathLength={1} />
    </svg>
  );
}
