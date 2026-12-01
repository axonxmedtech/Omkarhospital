import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import {
  EcgLine,
  FloatingMotif,
  IvStand,
  RollingBed,
  Stethoscope,
} from "@/components/ui/medical-art";
import heroImage from "@/assets/images/hospital-front.jpg";
import aboutImage from "@/assets/images/caring-hands.jpg";
import { siteConfig, telHref } from "@/config/site";
import { doctor } from "@/content/doctors";
import { Arrow, ButtonLink } from "@/components/ui/button";
import { Container, SectionHeading } from "@/components/ui/section";
import { OpdStatus } from "@/components/ui/opd-status";
import { Stamp } from "@/components/ui/stamp";
import { Marquee } from "@/components/sections/marquee";
import { ServiceTiles } from "@/components/sections/service-tiles";
import { Blob, Circled, Sparkle } from "@/components/ui/hand-drawn";
import { DoctorLetterhead, DoctorMargin } from "@/components/sections/doctor-card";
import { ContactDetails, NoticeBoard } from "@/components/sections/visit-info";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const facts = [
  { k: "24×7", v: "OPD, emergency & admission" },
  { k: `${doctor.experienceYears}`, v: "Years of the doctor's experience" },
  { k: "Skin", v: "Skin treatment & procedures" },
  { k: "Dental", v: "Implants, RCT, braces & more" },
];

// 2 columns on phones, 4 in a row from `sm`; dividers only between neighbours.
const factCell = [
  "pr-4",
  "border-line border-l pl-4 sm:pl-6",
  "pr-4 sm:border-line sm:border-l sm:pl-6",
  "border-line border-l pl-4 sm:pl-6",
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ───────────────────────────────────────────── */}
      <section data-section="Welcome" data-index="00" className="relative overflow-hidden">
        {/* Floating medical motifs: bob continuously + drift at different scroll speeds */}
        <FloatingMotif
          motif="capsule"
          speed={1.8}
          duration={7}
          className="text-clay-bright/70 top-[12%] left-[47%] hidden size-12 lg:block"
        />
        <FloatingMotif
          motif="plus"
          speed={2.4}
          duration={5}
          delay={-1}
          className="text-forest/40 top-[6%] right-[3%] size-7"
        />
        <FloatingMotif
          motif="heart"
          speed={1.2}
          duration={6.5}
          delay={-3}
          className="text-clay-bright/60 top-[58%] left-[1.5%] hidden size-10 xl:block"
        />
        <FloatingMotif
          motif="drop"
          speed={2}
          duration={5.5}
          delay={-1.5}
          rotate={-4}
          className="text-forest/40 right-[2%] bottom-[14%] hidden size-8 md:block"
        />
        <Container className="grid items-center gap-14 pt-12 pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:pt-16 lg:pb-24">
          <div>
            <div className="border-line animate-rise inline-flex rounded-full border px-4 py-2">
              <OpdStatus />
            </div>

            <h1 className="animate-rise mt-8 text-[clamp(3rem,7.2vw,6.4rem)] leading-[0.94] [animation-delay:80ms]">
              Good care begins with a doctor{" "}
              <Circled>
                <em className="text-clay font-display">who listens.</em>
              </Circled>
            </h1>

            <p className="text-ink-soft animate-rise mt-8 max-w-[52ch] text-lg [animation-delay:160ms] sm:text-xl">
              {siteConfig.name} in {siteConfig.city} is open day and night for OPD, emergencies,
              surgery, deliveries and admission, with skin and dental care. Led by Dr. Bapusaheb
              Ingale (MBBS).
            </p>

            <div className="animate-rise mt-10 flex flex-wrap gap-3 [animation-delay:240ms]">
              <ButtonLink href="/contact#appointment">
                Book a visit <Arrow />
              </ButtonLink>
              <ButtonLink href={telHref} variant="ghost">
                Call {siteConfig.contact.phone}
              </ButtonLink>
            </div>

            <dl className="border-line animate-rise mt-14 grid grid-cols-2 gap-y-4 border-t [animation-delay:320ms] sm:grid-cols-4 sm:gap-y-0">
              {facts.map((f, i) => (
                <div key={f.k} className={factCell[i]}>
                  <dt className="text-forest pt-5 font-serif text-4xl font-semibold italic lining-nums">
                    {f.k}
                  </dt>
                  <dd className="text-ink-soft mt-1 text-sm">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="animate-rise relative isolate mx-auto w-full max-w-md [animation-delay:200ms] lg:max-w-none">
            <Blob className="animate-float absolute -top-16 -right-6 -z-10 size-[85%] translate-x-1/4 text-[#EBC48F] sm:-right-10" />
            <Sparkle className="text-clay-bright absolute top-6 -left-8 size-7" />
            <Sparkle className="text-forest absolute top-1/3 -right-6 size-4" />
            <div className="arch border-ink relative aspect-[1280/1169] border-[1.5px]">
              <Image
                src={heroImage}
                alt="The front of Omkar Hospital in Shikrapur, with its signboards and the medical store beside the entrance"
                fill
                preload
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="hero-drift object-cover"
              />
            </div>
            <Stamp className="bg-paper text-clay absolute -bottom-10 -left-6 rounded-full p-2 sm:-left-12" />
            <figcaption className="text-ink-soft mt-4 pl-32 text-right text-sm italic sm:pl-0">
              Omkar Hospital, Shikrapur. Open day and night.
            </figcaption>
          </figure>
        </Container>
      </section>

      <Marquee />

      {/* ── 01 The hospital ────────────────────────────────── */}
      <section aria-labelledby="about-heading" className="py-24 sm:py-32">
        <Container>
          <SectionHeading
            id="about-heading"
            index="01"
            label="The hospital"
            title={
              <>
                Small enough to know you. <em className="text-forest">Equipped to admit you.</em>
              </>
            }
          />
          <div className="mt-16 grid gap-12 md:grid-cols-[12rem_1fr] md:gap-10">
            <div aria-hidden className="hidden justify-center md:flex">
              <Stethoscope className="text-forest/75 -mt-6 h-[540px] w-auto" />
            </div>
            <div className="grid items-start gap-12 lg:grid-cols-[1fr_0.9fr]">
              <div className="space-y-5 text-lg">
                <p className="first-letter:font-display first-letter:text-forest first-letter:float-left first-letter:mr-3 first-letter:text-7xl first-letter:leading-[0.8]">
                  Most visits start in our OPD. The doctor examines you, explains what is wrong in
                  plain words and prescribes treatment you can take at home.
                </p>
                <p className="text-ink-soft">
                  When a patient needs IV fluids, injections or closer watching, they are admitted
                  to our general, private or special wards, checked by the doctor on regular rounds
                  and looked after by nursing staff day and night.
                </p>
                <p className="text-ink-soft">
                  The hospital never closes, so accidents and emergencies are attended to at any
                  hour. Surgeries are done in our own operation theatre, mothers deliver here, and
                  skin and dental treatment are available too.
                </p>
              </div>
              <div className="relative isolate lg:mt-2">
                <Image
                  src={aboutImage}
                  alt="A caregiver comforting a patient with a hand on her shoulder"
                  placeholder="blur"
                  sizes="(min-width: 1024px) 35vw, 100vw"
                  className="aspect-[4/5] w-full object-cover"
                />
                <div
                  className="bg-forest absolute -right-3 -bottom-3 -z-10 size-full"
                  aria-hidden
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Heart-monitor trace between sections */}
      <div className="text-clay-bright -mt-8 mb-16 sm:mb-24">
        <EcgLine />
      </div>

      {/* ── 02 Services ────────────────────────────────────── */}
      <section aria-labelledby="services-heading" className="pb-24 sm:pb-32">
        <Container>
          <SectionHeading
            id="services-heading"
            index="02"
            label="Services"
            title="From everyday illness to surgery and delivery, under one roof."
          />
          <div className="mt-14">
            <ServiceTiles />
          </div>

          {/* A bed rolls across the ward floor towards the IV stand as you scroll */}
          <div className="roll-track @container relative mt-20 h-44 overflow-hidden" aria-hidden>
            <div className="roll-across text-forest absolute bottom-3 left-0 w-40 [--roll-distance:calc(100cqw_-_100%)] sm:w-56 sm:[--roll-distance:calc(100cqw_-_100%_-_7rem)]">
              <RollingBed />
            </div>
            <IvStand className="text-clay absolute right-8 bottom-3 hidden h-40 sm:block" />
            <div className="border-ink/40 absolute inset-x-0 bottom-3 border-b-2 border-dashed" />
          </div>
        </Container>
      </section>

      {/* ── 03 Doctors ─────────────────────────────────────── */}
      <section
        aria-labelledby="doctors-heading"
        className="relative isolate overflow-x-clip py-24 sm:py-32"
      >
        <div aria-hidden className="doors-open bg-paper-deep absolute inset-0 -z-10" />
        <Container>
          <SectionHeading
            id="doctors-heading"
            index="03"
            label="Doctor"
            title={
              <>
                Meet your <em className="text-forest">doctor.</em>
              </>
            }
          />
          <div className="mt-16 grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
            <div className="tilt-in" style={{ "--tilt-from": "-8deg" } as CSSProperties}>
              <DoctorLetterhead doctor={doctor} tilt={-1.2} />
            </div>
            <DoctorMargin doctor={doctor} className="rise-on-scroll" />
          </div>
        </Container>
      </section>

      {/* ── 04 Visit ───────────────────────────────────────── */}
      <section aria-labelledby="visit-heading" className="py-24 sm:py-32">
        <Container>
          <SectionHeading
            id="visit-heading"
            index="04"
            label="Visit"
            title="Come any time. Here is where."
          />
          <div className="mt-14 grid gap-12 lg:grid-cols-[1.2fr_1fr]">
            <NoticeBoard />
            <div>
              <ContactDetails />
              <ButtonLink href="/contact#appointment" className="mt-8">
                Book a visit <Arrow />
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
