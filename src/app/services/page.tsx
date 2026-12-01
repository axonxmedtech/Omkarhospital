import type { Metadata } from "next";
import { breadcrumb, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { numerals, services } from "@/content/services";
import { cn } from "@/lib/utils";
import { Arrow, ButtonLink } from "@/components/ui/button";
import { Container, PageHeader } from "@/components/ui/section";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = pageMetadata({
  title: "OPD, Delivery, Skin & Dental in Shikrapur | Omkar Hospital",
  description: `24-hour OPD and emergency care, admission, surgery, deliveries, skin treatment and dental care (implants, RCT, braces) at ${siteConfig.name}, ${siteConfig.city}.`,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumb("Services", "/services")} />
      <PageHeader
        index="02"
        title={
          <>
            Our <em className="text-forest">services</em>
          </>
        }
        intro="Everything we offer at Omkar Hospital, Shikrapur: OPD, admission, skin and dental care, surgery in our own OT, deliveries, and emergency care around the clock."
      />

      {services.map((s, i) => (
        <section
          key={s.slug}
          id={s.slug}
          aria-labelledby={`${s.slug}-heading`}
          data-section={s.title}
          data-index={numerals[i]}
          className="relative isolate scroll-mt-32 py-20 sm:py-28"
        >
          {i % 2 === 1 && (
            <div aria-hidden className="doors-open bg-paper-deep absolute inset-0 -z-10" />
          )}
          <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            {/* Sticky title column */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <span className="font-display text-clay text-3xl italic">{numerals[i]}</span>
              <h2 id={`${s.slug}-heading`} className="mt-2 text-5xl leading-[0.95] sm:text-6xl">
                {s.title}
              </h2>
              <p className="text-ink-soft mt-6 max-w-[44ch] text-lg">{s.summary}</p>
              <ButtonLink href="/contact#appointment" className="mt-8">
                Book a visit <Arrow />
              </ButtonLink>
            </div>

            <div>
              <div
                className={cn(
                  "relative aspect-[4/3] overflow-hidden",
                  i === 1 ? "arch aspect-[5/4]" : "rounded-sm",
                )}
              >
                <Image
                  src={s.image}
                  alt={s.imageAlt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-10 space-y-4 text-lg">
                {s.description.map((p) => (
                  <p key={p} className="text-ink-soft max-w-[60ch]">
                    {p}
                  </p>
                ))}
              </div>

              <div className="bg-sheet mt-10 flex gap-5 p-7 shadow-[0_24px_50px_-30px_rgba(23,64,47,0.35)] sm:p-9">
                <span
                  className="font-display text-clay-bright text-5xl leading-none italic"
                  aria-hidden
                >
                  ℞
                </span>
                <div className="flex-1">
                  <h3 className="text-ink-soft font-sans text-xs font-semibold tracking-[0.18em] uppercase">
                    {s.includesTitle}
                  </h3>
                  <ul className="ruled mt-2 leading-[2.4rem]">
                    {s.includes.map((item) => (
                      <li key={item} className="font-display text-lg/[2.4rem] italic">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Container>
        </section>
      ))}

      <CtaBand title="Not sure which service you need?" />
    </>
  );
}
