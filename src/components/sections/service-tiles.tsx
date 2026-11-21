import Image from "next/image";
import Link from "next/link";
import { serviceBySlug } from "@/content/services";
import { cn } from "@/lib/utils";
import type { Service } from "@/types";

/**
 * Home-page collage of services: tiles of different colour and size,
 * with hard ink outlines and offset shadows that lift on hover.
 */
const tile =
  "group relative flex flex-col border-[1.5px] border-ink shadow-[7px_7px_0_var(--ink)] transition-[transform,box-shadow] duration-300 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[11px_11px_0_var(--ink)]";

export function ServiceTiles() {
  const opd = serviceBySlug("opd");
  const emergency = serviceBySlug("emergency");
  const ipd = serviceBySlug("ipd");
  const skin = serviceBySlug("skin");
  const dental = serviceBySlug("dental");
  const ot = serviceBySlug("ot");
  const delivery = serviceBySlug("delivery");
  return (
    <div className="grid gap-8 md:grid-cols-12 md:gap-10">
      {/* OPD — the big one */}
      <Link
        href={`/services#${opd.slug}`}
        className={cn(tile, "bg-forest text-paper md:col-span-7 md:row-span-2")}
      >
        <div className="border-ink relative aspect-[16/10] overflow-hidden border-b-[1.5px]">
          <Image
            src={opd.image}
            alt={opd.imageAlt}
            fill
            placeholder="blur"
            sizes="(min-width: 768px) 55vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col p-7 sm:p-9">
          <span className="font-display text-turmeric text-2xl italic">i.</span>
          <h3 className="text-paper mt-2 text-4xl sm:text-5xl">{opd.title}</h3>
          <p className="text-sage-ink mt-4 max-w-[46ch] text-lg">{opd.summary}</p>
          <TileLink light>Read about OPD</TileLink>
        </div>
      </Link>

      {/* IPD — turmeric */}
      <Link
        href={`/services#${ipd.slug}`}
        className={cn(
          tile,
          "bg-[#EBC48F] p-7 sm:p-8 md:col-span-5 md:mt-10 md:rotate-[1.2deg] md:hover:rotate-0",
        )}
      >
        <span className="font-display text-clay text-2xl italic">ii.</span>
        <h3 className="mt-2 text-4xl">{ipd.title}</h3>
        <p className="mt-3 text-[#3d3a2c]">{ipd.summary}</p>
        <TileLink>Read about IPD</TileLink>
      </Link>

      {/* Skin — paper with a round photo */}
      <Link
        href={`/services#${skin.slug}`}
        className={cn(
          tile,
          "bg-sheet flex-col items-start gap-6 p-7 sm:flex-row sm:items-center sm:p-8 md:col-span-5 md:-rotate-[0.8deg] md:hover:rotate-0",
        )}
      >
        <div className="border-ink relative size-28 shrink-0 overflow-hidden rounded-full border-[1.5px] sm:size-32">
          <Image
            src={skin.image}
            alt=""
            fill
            placeholder="blur"
            sizes="8rem"
            className="object-cover"
          />
        </div>
        <div>
          <span className="font-display text-clay text-2xl italic">iii.</span>
          <h3 className="mt-1 text-4xl">{skin.title}</h3>
          <p className="text-ink-soft mt-2">{skin.summary}</p>
          <TileLink>Read about skin care</TileLink>
        </div>
      </Link>

      {/* Row two: dental, OT, delivery — photo-topped tiles, each a different paper */}
      <PhotoTile
        service={dental}
        numeral="iv."
        link="Read about dental care"
        className="bg-sheet md:col-span-4 md:rotate-[0.8deg] md:hover:rotate-0"
      />
      <PhotoTile
        service={ot}
        numeral="v."
        link="Read about the OT"
        light
        className="bg-forest-deep text-paper md:col-span-4 md:mt-10"
      />
      <PhotoTile
        service={delivery}
        numeral="vi."
        link="Read about delivery care"
        className="bg-sage md:col-span-4 md:-rotate-[0.8deg] md:hover:rotate-0"
      />

      {/* Emergency — full-width clay strip, the round-the-clock promise set large */}
      <Link
        href={`/services#${emergency.slug}`}
        className={cn(
          tile,
          "bg-clay text-paper grid items-center gap-6 p-7 sm:p-9 md:col-span-12 md:grid-cols-[auto_1fr_auto] md:gap-12",
        )}
      >
        <p className="text-turmeric font-serif text-7xl leading-none font-semibold italic lining-nums sm:text-8xl">
          24×7
        </p>
        <div>
          <span className="font-display text-2xl text-[#f3dcc6] italic">vii.</span>
          <h3 className="text-paper mt-1 text-4xl">{emergency.title}</h3>
          <p className="mt-2 max-w-[52ch] text-[#f3dcc6]">{emergency.summary}</p>
        </div>
        <TileLink light>Read about emergency care</TileLink>
      </Link>
    </div>
  );
}

function PhotoTile({
  service,
  numeral,
  link,
  light = false,
  className,
}: {
  service: Service;
  numeral: string;
  link: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <Link href={`/services#${service.slug}`} className={cn(tile, className)}>
      <div className="border-ink relative aspect-[3/2] overflow-hidden border-b-[1.5px]">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          placeholder="blur"
          sizes="(min-width: 768px) 30vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <span className={cn("font-display text-2xl italic", light ? "text-turmeric" : "text-clay")}>
          {numeral}
        </span>
        <h3 className={cn("mt-1 text-3xl", light && "text-paper")}>{service.title}</h3>
        <p className={cn("mt-2", light ? "text-sage-ink" : "text-ink-soft")}>{service.summary}</p>
        <TileLink light={light}>{link}</TileLink>
      </div>
    </Link>
  );
}

function TileLink({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span
      className={cn(
        "mt-6 inline-flex w-fit items-center gap-2 font-semibold underline decoration-2 underline-offset-[6px]",
        light ? "text-paper decoration-turmeric" : "text-forest decoration-clay-bright",
      )}
    >
      {children}
      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
        aria-hidden
      >
        <path d="M3 10h13M11 5l5 5-5 5" />
      </svg>
    </span>
  );
}
