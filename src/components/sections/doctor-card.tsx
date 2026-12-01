import Link from "next/link";
import type { Doctor } from "@/types";
import { cn } from "@/lib/utils";

/** Arch-shaped monogram — stands in until real doctor photos are provided. */
export function DoctorMonogram({ doctor, className }: { doctor: Doctor; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "arch bg-forest text-paper font-display grid h-28 w-22 shrink-0 place-items-end justify-center pb-4 text-3xl italic",
        className,
      )}
    >
      {doctor.initials}
    </div>
  );
}

/**
 * A doctor presented as a prescription-pad letterhead.
 * `tilt` rotates the sheet slightly, like paper on a desk.
 */
export function DoctorLetterhead({
  doctor,
  tilt = 0,
  className,
  headingLevel = "h3",
}: {
  doctor: Doctor;
  tilt?: number;
  className?: string;
  /** Heading level for the doctor's name; h2 where it sits directly under the page title. */
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <article
      style={{ rotate: `${tilt}deg` }}
      className={cn(
        "bg-sheet relative p-7 shadow-[0_30px_60px_-30px_rgba(23,64,47,0.35)] transition-[rotate] duration-500 hover:rotate-0 sm:p-10",
        className,
      )}
    >
      {/* Letterhead */}
      <header className="border-forest flex items-start justify-between gap-6 border-b-4 border-double pb-6">
        <div>
          <Heading className="text-3xl leading-tight sm:text-4xl">{doctor.name}</Heading>
          <p className="text-clay mt-1 font-semibold tracking-wide">
            {doctor.qualification} <span className="text-line">/</span> {doctor.role}
          </p>
        </div>
        <DoctorMonogram doctor={doctor} />
      </header>

      <p className="text-ink-soft mt-6">{doctor.summary}</p>

      <div className="mt-6 flex gap-4">
        <span
          className="font-display text-clay-bright -mt-1 text-5xl leading-none italic"
          aria-hidden
        >
          ℞
        </span>
        <ul className="ruled flex-1 leading-[2.4rem]" aria-label={`${doctor.name} treats`}>
          {doctor.treats.map((t) => (
            <li key={t} className="font-display text-lg/[2.4rem] italic">
              {t}
            </li>
          ))}
        </ul>
      </div>

      <footer className="border-line mt-8 border-t pt-5">
        <dl className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
          <LetterheadFact label="Experience">{doctor.experienceYears} years</LetterheadFact>
          <LetterheadFact label="Available">{doctor.timings}</LetterheadFact>
          <LetterheadFact label="Speaks">{doctor.languages.join(", ")}</LetterheadFact>
        </dl>
        <Link
          href="/contact#appointment"
          className="text-forest decoration-clay-bright hover:decoration-forest mt-6 inline-block font-semibold underline decoration-2 underline-offset-[6px]"
        >
          Book with {doctor.name.split(" ").slice(0, 2).join(" ")}
        </Link>
      </footer>
    </article>
  );
}

function LetterheadFact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-ink-soft text-xs font-semibold tracking-[0.18em] uppercase">{label}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  );
}

/**
 * Companion to the letterhead: years of practice set large, like a figure
 * written in the margin, with languages and availability beneath.
 */
export function DoctorMargin({ doctor, className }: { doctor: Doctor; className?: string }) {
  return (
    <div className={cn("flex flex-col justify-center", className)}>
      <p className="text-forest font-serif text-[clamp(6rem,14vw,11rem)] leading-[0.8] font-semibold italic lining-nums">
        {doctor.experienceYears}
      </p>
      <p className="font-display mt-4 max-w-[16ch] text-3xl leading-tight sm:text-4xl">
        years of <em className="text-clay">treating patients.</em>
      </p>
      <dl className="border-ink/80 mt-10 max-w-sm divide-y divide-[var(--line)] border-t">
        <div className="flex justify-between gap-6 py-4">
          <dt className="text-ink-soft">Speaks</dt>
          <dd className="text-right font-semibold">{doctor.languages.join(" · ")}</dd>
        </div>
        <div className="flex justify-between gap-6 py-4">
          <dt className="text-ink-soft">Available</dt>
          <dd className="text-right font-semibold">Day &amp; night</dd>
        </div>
      </dl>
    </div>
  );
}
