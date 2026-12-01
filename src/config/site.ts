/**
 * Hospital details used across the site.
 * Values marked TODO still need confirming with the hospital.
 */

export const siteConfig = {
  name: "Omkar Hospital",
  city: "Shikrapur",
  description:
    "24-hour hospital in Shikrapur for OPD, emergencies, accidents, surgery, deliveries and admission, with skin and dental care. Dr. Bapusaheb Ingale (MBBS).",
  /**
   * Public address of the site, used for SEO links, the sitemap and share previews.
   * Set NEXT_PUBLIC_SITE_URL once the domain is live; on Vercel it falls back to the
   * project's production URL.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  timeZone: "Asia/Kolkata",
  contact: {
    phone: "+91 98509 14919",
    altPhone: "+91 75071 64010",
    /** WhatsApp number with country code, digits only. Appointment requests go here. */
    whatsapp: "919850914919",
    email: "drbapusahebingale@gmail.com",
    // TODO: confirm spelling of "Karanje Nagar 1" and add the PIN code.
    addressLines: ["Near Water Tank, Karanje Nagar 1", "Shikrapur, Tal. Shirur", "Dist. Pune"],
    /** Google Maps listing, used for "Get directions". */
    mapLink: "https://share.google/t50BN6uQmEbIvmntj",
    /** Text searched on Google Maps for the embedded map. Leave empty to hide the map. */
    mapQuery: "Omkar Hospital, Shikrapur",
  },
  /** The hospital is open round the clock; these rows appear on the timings board. */
  hours: [
    { label: "OPD consultation", value: "24 hours" },
    { label: "Emergency & accidents", value: "24 hours" },
    { label: "Admission (IPD)", value: "24 hours" },
  ],
  wards: ["General ward", "Private ward", "Special ward"],
  facilities: [
    "Operation theatre (OT)",
    "Pharmacy",
    "ECG",
    "X-ray",
    "Ambulance",
    "Dressing & minor procedures",
    "Skin procedures",
  ],
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Doctor", href: "/doctors" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;
export const telHref = tel(siteConfig.contact.phone);
export const altTelHref = tel(siteConfig.contact.altPhone);
export const whatsappHref = `https://wa.me/${siteConfig.contact.whatsapp}`;
