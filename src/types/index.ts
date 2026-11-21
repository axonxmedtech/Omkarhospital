import type { StaticImageData } from "next/image";

export interface Doctor {
  slug: string;
  name: string;
  initials: string;
  qualification: string;
  role: string;
  summary: string;
  treats: string[];
  /** When the doctor can be seen. */
  timings: string;
  /** e.g. "30+" */
  experienceYears: string;
  languages: string[];
}

export interface Service {
  slug: string;
  title: string;
  summary: string;
  description: string[];
  /** Heading for the `includes` list. */
  includesTitle: string;
  includes: string[];
  image: StaticImageData;
  imageAlt: string;
}
