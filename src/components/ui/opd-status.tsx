import { cn } from "@/lib/utils";

/** "Open 24×7" badge with a live pulse — the hospital never closes. */
export function OpdStatus({
  tone = "paper",
  short = false,
  className,
}: {
  tone?: "paper" | "forest";
  /** Drop the "OPD & emergency" detail where space is tight. */
  short?: boolean;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 text-sm font-medium",
        tone === "forest" ? "text-sage" : "text-ink",
        className,
      )}
    >
      <span className="relative flex size-2.5" aria-hidden>
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
        <span className="relative inline-flex size-2.5 rounded-full bg-emerald-600" />
      </span>
      Open 24×7{short ? "" : " · OPD & emergency"}
    </p>
  );
}
