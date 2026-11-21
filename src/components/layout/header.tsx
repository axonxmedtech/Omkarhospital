"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig, telHref } from "@/config/site";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/section";
import { OpdStatus } from "@/components/ui/opd-status";

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="flex flex-col items-center leading-none">
      <span
        className={cn(
          "pl-[0.22em] font-serif text-[1.75rem] font-semibold tracking-[0.22em] uppercase",
          light ? "text-paper" : "text-forest",
        )}
      >
        Omkar
      </span>
      <span
        className={cn(
          "mt-1.5 flex items-center gap-2 text-[0.56rem] font-medium tracking-[0.46em] uppercase",
          light ? "text-sage-ink" : "text-clay",
        )}
      >
        <span aria-hidden className="h-px w-3 bg-current opacity-60" />
        <span className="pl-[0.46em]">Hospital</span>
        <span aria-hidden className="h-px w-3 bg-current opacity-60" />
      </span>
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="bg-paper/90 border-ink/80 sticky top-0 z-40 border-b backdrop-blur-md">
      {/* Segmented bar: wordmark | nav | status | appointments | book */}
      <div className="flex h-[76px] items-stretch">
        <Link
          href="/"
          aria-label={`${siteConfig.name} home`}
          onClick={() => setOpen(false)}
          className="flex items-center px-4 sm:px-8"
        >
          <Wordmark />
        </Link>

        <nav
          aria-label="Main"
          className="border-line hidden flex-1 items-center border-l px-6 md:flex"
        >
          <ul className="flex items-center gap-1">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors duration-300",
                    isActive(item.href) ? "bg-forest text-paper" : "text-ink hover:bg-paper-deep",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-stretch">
          {pathname !== "/" && (
            <div className="border-line hidden items-center border-l px-6 xl:flex">
              <OpdStatus short />
            </div>
          )}
          <a
            href={telHref}
            className="border-line group hidden flex-col justify-center border-l px-6 lg:flex"
          >
            <span className="text-ink-soft text-[0.68rem] font-semibold tracking-[0.2em] uppercase">
              Appointments
            </span>
            <span className="text-forest text-[15px] font-semibold group-hover:underline">
              {siteConfig.contact.phone}
            </span>
          </a>
          <Link
            href="/contact#appointment"
            className="bg-clay text-paper hidden items-center gap-2 px-8 text-[15px] font-semibold transition-colors hover:bg-[#7a3e12] md:flex"
          >
            Book a visit
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              className="size-4"
              aria-hidden
            >
              <path d="M3 10h13M11 5l5 5-5 5" />
            </svg>
          </Link>
          <button
            type="button"
            className="border-line flex cursor-pointer items-center gap-2 border-l px-5 text-sm font-semibold md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
            <span className="flex w-4 flex-col gap-1" aria-hidden>
              <span
                className={cn(
                  "bg-ink h-px w-full transition-transform duration-300",
                  open && "translate-y-[2.5px] rotate-45",
                )}
              />
              <span
                className={cn(
                  "bg-ink h-px w-full transition-transform duration-300",
                  open && "-translate-y-[2.5px] -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="bg-forest text-paper fixed inset-x-0 top-[76px] bottom-0 overflow-y-auto md:hidden"
        >
          <Container className="flex min-h-full flex-col py-8">
            <ul>
              {siteConfig.nav.map((item, i) => (
                <li
                  key={item.href}
                  className="animate-rise border-paper/15 border-b"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="font-display flex items-baseline justify-between py-4 text-4xl"
                  >
                    {item.label}
                    <span className="text-turmeric font-sans text-sm">0{i + 1}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-auto space-y-4 pt-10">
              <OpdStatus tone="forest" />
              <a href={telHref} className="font-display block text-3xl">
                {siteConfig.contact.phone}
              </a>
            </div>
          </Container>
        </nav>
      )}
    </header>
  );
}
