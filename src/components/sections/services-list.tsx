import Image from "next/image";
import Link from "next/link";
import { numerals, services } from "@/content/services";

/** Editorial index of services — rows, not cards. */
export function ServicesList() {
  return (
    <ol className="border-ink/80 border-b">
      {services.map((s, i) => (
        <li key={s.slug} className="border-ink/80 border-t">
          <Link
            href={`/services#${s.slug}`}
            className="group grid items-center gap-x-8 gap-y-4 py-8 md:grid-cols-[4rem_1.1fr_1fr_11rem] md:py-10"
          >
            <span className="font-display text-clay text-2xl italic">{numerals[i]}</span>
            <h3 className="group-hover:text-forest text-4xl leading-none transition-[color,font-style] duration-300 group-hover:italic sm:text-5xl">
              {s.title}
            </h3>
            <p className="text-ink-soft max-w-[42ch]">
              {s.summary}
              <span className="text-forest decoration-clay-bright mt-3 block font-semibold underline decoration-2 underline-offset-[6px]">
                Read more
              </span>
            </p>
            <div className="relative hidden aspect-[4/3] overflow-hidden md:block">
              <Image
                src={s.image}
                alt=""
                fill
                sizes="11rem"
                placeholder="blur"
                className="object-cover grayscale-[35%] transition-[transform,filter] duration-700 group-hover:scale-105 group-hover:grayscale-0"
              />
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
}
