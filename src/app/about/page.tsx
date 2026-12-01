import type { Metadata } from "next";
import { breadcrumb, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import Image from "next/image";
import Link from "next/link";
import roomImage from "@/assets/images/examination-room.jpg";
import { siteConfig } from "@/config/site";
import { doctor } from "@/content/doctors";
import { Container, PageHeader, SectionHeading } from "@/components/ui/section";
import { ServicesList } from "@/components/sections/services-list";
import { DoctorMonogram } from "@/components/sections/doctor-card";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = pageMetadata({
  title: "About Omkar Hospital",
  description: `About ${siteConfig.name}, ${siteConfig.city}: a 24-hour hospital for OPD, emergencies, admission, surgery, deliveries, skin and dental care, led by Dr. Bapusaheb Ingale (MBBS).`,
  path: "/about",
});

const principles = [
  {
    title: "We listen first.",
    text: "Every visit starts with your story. We take the time to understand the problem before we treat it.",
  },
  {
    title: "We explain plainly.",
    text: "You leave knowing what is wrong, what the medicine does and when to come back.",
  },
  {
    title: "We follow through.",
    text: "Follow-up visits make sure the treatment is working and recovery is on track.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumb("About", "/about")} />
      <PageHeader
        index="01"
        title={
          <>
            About <em className="text-forest">the hospital</em>
          </>
        }
        intro="A family hospital in Shikrapur, open 24 hours for OPD, emergencies, surgery, deliveries, skin and dental care."
      />

      <section className="py-20 sm:py-28">
        <Container className="grid items-start gap-14 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
          <div className="space-y-6 text-lg">
            <p className="font-display text-3xl leading-snug sm:text-4xl">
              {siteConfig.name} is run by Dr. Bapusaheb Ingale, who has treated patients for more
              than 30 years. People come to us for everyday illness, accidents, skin problems and
              treatment that needs <em className="text-clay">a stay in hospital.</em>
            </p>
            <p className="text-ink-soft max-w-[60ch]">
              The hospital is open 24 hours, every day. Our OPD is where most visits begin:
              consultations, check-ups and follow-ups. Patients who need closer care are admitted to
              our general, private or special wards, where the doctor checks on them regularly and
              nursing staff look after them day and night.
            </p>
            <p className="text-ink-soft max-w-[60ch]">
              The hospital has its own operation theatre, pharmacy, ECG, X-ray and ambulance.
              Surgeries and deliveries are done here, and alongside general and accident cases, skin
              and dental treatment are available, so patients don&apos;t need to travel elsewhere
              for this care.
            </p>
          </div>
          <figure>
            <div className="arch relative aspect-[3/4]">
              <Image
                src={roomImage}
                alt="A clean, bright examination room"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 35vw, 100vw"
                className="object-cover"
              />
            </div>
          </figure>
        </Container>
      </section>

      <section aria-labelledby="principles-heading" className="relative isolate py-24 sm:py-28">
        <div aria-hidden className="doors-open bg-forest absolute inset-0 -z-10" />
        <Container>
          <SectionHeading
            id="principles-heading"
            tone="forest"
            index="02"
            label="How we work"
            title="Three promises to every patient."
          />
          <ol className="border-paper/20 mt-16 grid border-t md:grid-cols-3">
            {principles.map((p, i) => (
              <li
                key={p.title}
                className="border-paper/20 py-8 md:border-l md:px-8 md:py-10 md:first:border-l-0 md:first:pl-0"
              >
                <span className="font-display text-turmeric text-6xl italic">{i + 1}</span>
                <h3 className="text-paper mt-4 text-2xl">{p.title}</h3>
                <p className="text-sage-ink mt-3">{p.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="offer-heading" className="py-24 sm:py-28">
        <Container>
          <SectionHeading id="offer-heading" index="03" label="Services" title="What we offer." />
          <div className="mt-14">
            <ServicesList />
          </div>
        </Container>
      </section>

      <section aria-labelledby="team-heading" className="pb-24 sm:pb-28">
        <Container>
          <SectionHeading id="team-heading" index="04" label="Doctor" title="The doctor." />
          <Link
            href="/doctors"
            className="group border-ink/80 mt-14 flex items-end gap-6 border-t pt-6 md:ml-[13.5rem] md:max-w-xl"
          >
            <DoctorMonogram doctor={doctor} />
            <div>
              <p className="font-display group-hover:text-forest text-3xl transition-colors group-hover:italic">
                {doctor.name}
              </p>
              <p className="text-ink-soft">
                {doctor.qualification} · {doctor.role}
              </p>
              <p className="text-ink-soft text-sm">
                {doctor.experienceYears} years · Speaks {doctor.languages.join(", ")}
              </p>
            </div>
          </Link>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
