import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/* Line-art medical motifs. All decorative (aria-hidden); motion lives in globals.css. */

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/* ── ECG monitor line: faint trace + bright pulse sweeping across, forever ── */
function ecgPath(beats: number) {
  const beat = "h34 l6 -8 l6 8 h10 l5 -36 l7 62 l6 -26 h12 l8 -10 l8 10 h38";
  return `M0 40 ${Array.from({ length: beats }, () => beat).join(" ")}`;
}

export function EcgLine({ className, beats = 9 }: { className?: string; beats?: number }) {
  const d = ecgPath(beats);
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${beats * 140} 80`}
      preserveAspectRatio="none"
      className={cn("h-16 w-full", className)}
    >
      <path
        d={d}
        {...stroke}
        strokeWidth="1.5"
        className="opacity-25"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d={d}
        {...stroke}
        strokeWidth="2.5"
        pathLength={1}
        className="ecg-pulse"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/* ── Stethoscope that draws itself as it scrolls into view ── */
export function Stethoscope({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 120 620" className={cn("draw-on-scroll", className)}>
      <g {...stroke} strokeWidth="2.2">
        <circle cx="30" cy="16" r="6" pathLength={1} />
        <circle cx="90" cy="16" r="6" pathLength={1} />
        <path d="M30 22c0 50 6 80 30 104" pathLength={1} />
        <path d="M90 22c0 50-6 80-30 104" pathLength={1} />
        <path d="M60 126c0 70-46 92-38 170 8 76 84 84 78 164-5 62-40 66-40 112" pathLength={1} />
        <circle cx="60" cy="592" r="20" pathLength={1} />
        <circle cx="60" cy="592" r="9" pathLength={1} />
      </g>
    </svg>
  );
}

/* ── Hospital bed that rolls across its track while scrolling ── */
export function RollingBed({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 230 120" className={className}>
      <g {...stroke} strokeWidth="2.2">
        {/* headboard + footboard */}
        <path d="M16 22v70M16 34h14M206 48v44" />
        {/* frame */}
        <path d="M16 72h190" />
        {/* mattress, pillow, blanket fold */}
        <rect x="24" y="52" width="176" height="20" rx="5" />
        <rect x="30" y="40" width="38" height="13" rx="6.5" />
        <path d="M110 52c10 6 22 6 32 0" />
        {/* side rail */}
        <path d="M80 52V40h90v12M100 40v12M125 40v12M150 40v12" />
        {/* legs */}
        <path d="M34 72v18M190 72v18" />
      </g>
      {[34, 190].map((cx) => (
        <g key={cx} className="wheel" {...stroke} strokeWidth="2.2">
          <circle cx={cx} cy="100" r="9" />
          <path d={`M${cx - 9} 100h18M${cx} 91v18`} strokeWidth="1.4" />
        </g>
      ))}
    </svg>
  );
}

/* ── IV stand with a gently swinging bag and falling drip ── */
export function IvStand({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 80 200" className={className}>
      <g {...stroke} strokeWidth="2.2">
        <path d="M40 14v176M18 190h44M22 14h36" />
        <g className="iv-swing">
          <path d="M40 14v8" />
          <rect x="27" y="22" width="26" height="38" rx="8" />
          <path d="M33 34h14" strokeWidth="1.4" />
          <path d="M40 60v14" />
          <rect x="36" y="74" width="8" height="12" rx="2" />
          <circle cx="40" cy="92" r="1.8" fill="currentColor" className="iv-drip" />
        </g>
      </g>
    </svg>
  );
}

/* ── Small floating motifs for the hero background ── */
const motifs = {
  capsule: (
    <>
      <rect x="4" y="14" width="40" height="20" rx="10" transform="rotate(-30 24 24)" />
      <path d="M17 35 31 13" />
    </>
  ),
  leaf: (
    <>
      <path d="M8 40C8 18 22 6 42 6c0 22-12 36-34 34Z" />
      <path d="M8 40 30 18" />
    </>
  ),
  plus: <path d="M18 6h12v12h12v12H30v12H18V30H6V18h12Z" />,
  drop: <path d="M24 4c10 14 16 22 16 30a16 16 0 0 1-32 0c0-8 6-16 16-30Z" />,
  heart: (
    <>
      <path d="M24 42S6 30 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 13-18 25-18 25Z" />
      <path d="M12 24h7l3-5 4 10 3-5h7" strokeWidth="1.6" />
    </>
  ),
};

export type Motif = keyof typeof motifs;

/**
 * A motif that bobs continuously (outer) and drifts with page scroll at `speed` (inner).
 * Two wrappers so the two transforms don't fight.
 */
export function FloatingMotif({
  motif,
  speed = 1,
  duration = 6,
  delay = 0,
  rotate = 6,
  className,
}: {
  motif: Motif;
  speed?: number;
  duration?: number;
  delay?: number;
  rotate?: number;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn("parallax pointer-events-none absolute", className)}
      style={{ "--speed": speed } as CSSProperties}
    >
      <div
        className="bob"
        style={
          {
            "--bob-duration": `${duration}s`,
            "--bob-delay": `${delay}s`,
            "--bob-rotate": `${rotate}deg`,
          } as CSSProperties
        }
      >
        <svg viewBox="0 0 48 48" className="size-full">
          <g {...stroke} strokeWidth="2">
            {motifs[motif]}
          </g>
        </svg>
      </div>
    </div>
  );
}
