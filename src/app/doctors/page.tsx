import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { breadcrumb, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/config/site";
import { doctor } from "@/content/doctors";
import { Container, PageHeader } from "@/components/ui/section";
import { DoctorLetterhead, DoctorMargin } from "@/components/sections/doctor-card";
import { NoticeBoard } from "@/components/sections/visit-info";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = pageMetadata({
  title: "Dr. Bapusaheb Ingale (MBBS), Doctor in Shikrapur",
  description: `${doctor.name} (${doctor.qualification}), ${doctor.experienceYears} years of experience at ${siteConfig.name}, ${siteConfig.city}: general practice, accident and emergency care, maternity, surgery and skin treatment.`,
  path: "/doctors",
});

export default function DoctorsPage() {
  return (
    <>
      <JsonLd data={breadcrumb("Doctor", "/doctors")} />
      <PageHeader
        index="03"
        title={
          <>
            Your <em className="text-forest">doctor</em>
          </>
        }
        intro={`${doctor.name} (${doctor.qualification}) has treated patients for more than 30 years, in the OPD, on the ward, in emergencies and for skin problems.`}
      />

      <section
        data-section={doctor.name}
        data-index="01"
        className="relative isolate overflow-x-clip py-20 sm:py-28"
      >
        <div aria-hidden className="doors-open bg-paper-deep absolute inset-0 -z-10" />
        <Container className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div
            id={doctor.slug}
            className="tilt-in scroll-mt-32"
            style={{ "--tilt-from": "-8deg" } as CSSProperties}
          >
            <DoctorLetterhead doctor={doctor} tilt={-1.2} />
          </div>
          <DoctorMargin doctor={doctor} className="rise-on-scroll" />
        </Container>
      </section>

      <section
        aria-label="Timings"
        data-section="Timings"
        data-index="02"
        className="scroll-mt-32 py-20 sm:py-28"
      >
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <h2 className="text-4xl leading-[1.05] sm:text-5xl">
            The hospital never closes. <em className="text-forest">Come any time.</em>
          </h2>
          <NoticeBoard />
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
