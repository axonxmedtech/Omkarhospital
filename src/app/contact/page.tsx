import type { Metadata } from "next";
import { breadcrumb, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/config/site";
import { Container, PageHeader } from "@/components/ui/section";
import { ContactDetails, NoticeBoard } from "@/components/sections/visit-info";
import { AppointmentForm } from "@/components/sections/appointment-form";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Directions | Omkar Hospital Shikrapur",
  description: `Phone, WhatsApp, address and directions for ${siteConfig.name}, near Water Tank, Karanje Nagar, ${siteConfig.city}. Open 24 hours.`,
  path: "/contact",
});

export default function ContactPage() {
  const { mapQuery } = siteConfig.contact;
  return (
    <>
      <JsonLd data={breadcrumb("Contact & Appointment", "/contact")} />
      <PageHeader
        index="04"
        title={
          <>
            Visit <em className="text-forest">us</em>
          </>
        }
        intro="We are open 24 hours. Call, walk in, or send an appointment request on WhatsApp."
      />

      <section data-section="Call, visit or book" data-index="01" className="py-20 sm:py-24">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="space-y-12">
            <ContactDetails />
            <NoticeBoard headingLevel="h2" />
          </div>

          <div
            id="appointment"
            className="bg-sheet relative scroll-mt-32 self-start p-7 shadow-[0_30px_60px_-30px_rgba(23,64,47,0.35)] sm:p-10"
          >
            <div className="border-forest mb-8 flex items-end justify-between gap-4 border-b-4 border-double pb-5">
              <h2 className="text-3xl sm:text-4xl">Appointment request</h2>
              <span
                className="font-display text-clay-bright text-5xl leading-none italic"
                aria-hidden
              >
                ℞
              </span>
            </div>
            <AppointmentForm />
          </div>
        </Container>
      </section>

      {mapQuery && (
        <section
          aria-label="Map"
          data-section="Map"
          data-index="02"
          className="border-line border-t"
        >
          <iframe
            title={`Map showing ${siteConfig.name}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
            className="block h-[420px] w-full border-0 grayscale-[40%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>
      )}
    </>
  );
}
