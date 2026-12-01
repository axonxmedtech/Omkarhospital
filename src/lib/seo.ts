import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { doctor } from "@/content/doctors";
import { services } from "@/content/services";
import heroImage from "@/assets/images/hospital-front.jpg";

/** Turn a site path ("/services") or asset src into a full URL. */
export const absoluteUrl = (path = "/") =>
  new URL(path, siteConfig.url.endsWith("/") ? siteConfig.url : `${siteConfig.url}/`).toString();

/** Places the hospital serves; used in structured data and keywords. */
export const areaServed = [
  "Shikrapur",
  "Shirur",
  "Talegaon Dhamdhere",
  "Koregaon Bhima",
  "Sanaswadi",
  "Ranjangaon",
  "Pune district",
];

export const keywords = [
  "Omkar Hospital",
  "Omkar Hospital Shikrapur",
  "ओंकार हॉस्पिटल शिक्रापूर",
  "hospital in Shikrapur",
  "24 hour hospital Shikrapur",
  "emergency hospital Shikrapur",
  "accident hospital Shikrapur",
  "maternity hospital Shikrapur",
  "delivery hospital Shikrapur",
  "skin doctor Shikrapur",
  "dentist Shikrapur",
  "dental implants Shikrapur",
  "root canal Shikrapur",
  "doctor in Shikrapur",
  "Dr. Bapusaheb Ingale",
  "hospital near Shirur",
  "hospital Pune Ahmednagar highway",
];

/** Shared Open Graph fields. A page's `openGraph` replaces the layout's, so each page repeats them. */
export const baseOpenGraph = {
  type: "website",
  locale: "en_IN",
  siteName: siteConfig.name,
  images: [
    {
      url: "/opengraph-image.jpg",
      width: 1200,
      height: 630,
      alt: `${siteConfig.name}, ${siteConfig.city}. Open 24×7 for OPD, emergency and admission.`,
    },
  ],
} satisfies Metadata["openGraph"];

/**
 * Per-page metadata with a canonical URL and matching Open Graph / Twitter fields.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    // Written in full per page, so the layout's "| Omkar Hospital…" suffix isn't added twice.
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { ...baseOpenGraph, title, description, url: path },
    twitter: { card: "summary_large_image", title, description },
  };
}

const hospitalId = absoluteUrl("/#hospital");
const doctorId = absoluteUrl("/doctors#doctor");
const websiteId = absoluteUrl("/#website");

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: siteConfig.contact.addressLines[0],
  addressLocality: "Shikrapur",
  addressRegion: "Maharashtra",
  addressCountry: "IN",
  // TODO: add postalCode once the hospital confirms the PIN.
};

const allDay = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ],
  opens: "00:00",
  closes: "23:59",
};

/** Site-wide graph: the hospital, its doctor and the website. Rendered once in the layout. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Hospital", "MedicalClinic"],
      "@id": hospitalId,
      name: siteConfig.name,
      alternateName: ["ओंकार हॉस्पिटल", `${siteConfig.name} ${siteConfig.city}`],
      description: siteConfig.description,
      url: absoluteUrl("/"),
      logo: absoluteUrl("/icon.svg"),
      image: absoluteUrl(heroImage.src),
      telephone: siteConfig.contact.phone.replace(/\s/g, ""),
      email: siteConfig.contact.email,
      address: postalAddress,
      hasMap: siteConfig.contact.mapLink,
      openingHoursSpecification: allDay,
      isAcceptingNewPatients: true,
      areaServed: areaServed.map((name) => ({ "@type": "Place", name })),
      knowsLanguage: doctor.languages,
      medicalSpecialty: [
        "PrimaryCare",
        "Emergency",
        "Surgical",
        "Obstetric",
        "Dermatology",
        "Dentistry",
      ],
      availableService: services.map((s) => ({
        "@type": "MedicalProcedure",
        name: s.title,
        description: s.summary,
        url: absoluteUrl(`/services#${s.slug}`),
      })),
      amenityFeature: [...siteConfig.facilities, ...siteConfig.wards].map((name) => ({
        "@type": "LocationFeatureSpecification",
        name,
        value: true,
      })),
      employee: { "@id": doctorId },
    },
    {
      "@type": "Physician",
      "@id": doctorId,
      name: doctor.name,
      description: doctor.summary,
      url: absoluteUrl("/doctors"),
      medicalSpecialty: ["PrimaryCare", "Emergency", "Dermatology"],
      knowsLanguage: doctor.languages,
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: doctor.qualification,
      },
      telephone: siteConfig.contact.phone.replace(/\s/g, ""),
      address: postalAddress,
      openingHoursSpecification: allDay,
      worksFor: { "@id": hospitalId },
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: absoluteUrl("/"),
      name: siteConfig.name,
      inLanguage: "en-IN",
      publisher: { "@id": hospitalId },
    },
  ],
};

/** Breadcrumb trail for an inner page: Home › {name}. */
export const breadcrumb = (name: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name, item: absoluteUrl(path) },
  ],
});
