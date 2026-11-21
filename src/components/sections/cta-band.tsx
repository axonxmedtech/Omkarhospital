import { altTelHref, siteConfig, telHref } from "@/config/site";
import { Arrow, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { Stamp } from "@/components/ui/stamp";
import { EcgLine } from "@/components/ui/medical-art";

/** Closing band: one question, the phone number set large, one button. */
export function CtaBand({ title = "Feeling unwell?" }: { title?: string }) {
  return (
    <section aria-label="Contact us" className="text-paper relative isolate overflow-hidden">
      <div aria-hidden className="doors-open bg-clay absolute inset-0 -z-10" />
      <EcgLine className="text-paper/70 absolute inset-x-0 top-4 h-12" beats={12} />
      <Container className="grid items-center gap-10 pt-24 pb-16 md:grid-cols-[1fr_auto] md:pt-28 md:pb-20">
        <div>
          <h2 className="text-paper text-4xl sm:text-5xl">{title}</h2>
          <p className="mt-3 text-lg text-[#f3dcc6]">
            Call the hospital any time, day or night, or send us a request.
          </p>
          <a
            href={telHref}
            className="font-display decoration-paper/40 hover:decoration-paper mt-6 inline-block text-4xl underline decoration-1 underline-offset-8 sm:text-6xl"
          >
            {siteConfig.contact.phone}
          </a>
          <a
            href={altTelHref}
            className="mt-3 block text-lg text-[#f3dcc6] underline-offset-4 hover:underline"
          >
            or {siteConfig.contact.altPhone}
          </a>
        </div>
        <div className="flex flex-col items-start gap-8 md:items-end">
          <Stamp className="text-paper/80 hidden size-32 md:block" />
          <ButtonLink href="/contact#appointment" variant="paper">
            Book a visit <Arrow />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
