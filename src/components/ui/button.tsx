import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const variants = {
  forest: "bg-forest text-paper hover:bg-forest-deep",
  clay: "bg-clay text-paper hover:bg-[#7a3e12]",
  ghost: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
  paper: "bg-paper text-forest hover:bg-sage",
  "ghost-light": "border border-paper/40 text-paper hover:bg-paper hover:text-forest",
} as const;

type StyleProps = { variant?: keyof typeof variants };

export function buttonClasses(variant: keyof typeof variants = "forest") {
  return cn(
    "group/btn inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-semibold tracking-wide transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 [&_svg]:size-[18px] [&_svg]:shrink-0",
    variants[variant],
  );
}

export function Button({ variant, className, ...props }: ComponentProps<"button"> & StyleProps) {
  return <button className={cn(buttonClasses(variant), className)} {...props} />;
}

export function ButtonLink({
  variant,
  className,
  ...props
}: ComponentProps<typeof Link> & StyleProps) {
  return <Link className={cn(buttonClasses(variant), className)} {...props} />;
}

/** Arrow that nudges right when its parent button is hovered. */
export function Arrow() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className="transition-transform duration-300 group-hover/btn:translate-x-1"
      aria-hidden
    >
      <path d="M3 10h13M11 5l5 5-5 5" />
    </svg>
  );
}
