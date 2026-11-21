import { cn } from "@/lib/utils";

/** Round rubber-stamp seal with text on a circular path and ℞ in the centre. */
export function Stamp({ className, spin = true }: { className?: string; spin?: boolean }) {
  const text = "OMKAR HOSPITAL · OPEN 24×7 · SHIKRAPUR · ";
  return (
    <div className={cn("relative size-36", className)} aria-hidden>
      <svg viewBox="0 0 200 200" className={cn("size-full", spin && "animate-spin-slow")}>
        <defs>
          <path id="stamp-circle" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="100" cy="100" r="56" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <text fill="currentColor" fontSize="17" letterSpacing="3.2" fontWeight="600">
          <textPath href="#stamp-circle">{text}</textPath>
        </text>
      </svg>
      <span className="font-display absolute inset-0 grid place-items-center text-5xl italic">
        ℞
      </span>
    </div>
  );
}
