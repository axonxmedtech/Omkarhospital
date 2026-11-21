import type { Doctor } from "@/types";

export const doctors: Doctor[] = [
  {
    slug: "dr-bapusaheb-ingale",
    name: "Dr. Bapusaheb Ingale",
    initials: "BI",
    qualification: "MBBS",
    role: "General Practitioner & Skin Specialist",
    summary:
      "Dr. Bapusaheb Ingale has been treating patients for more than 30 years. He sees patients in the OPD, looks after patients admitted to the hospital, attends to accident and emergency cases, and treats skin problems.",
    treats: [
      "General illness (general practice)",
      "Accidents and injuries",
      "Surgeries (OT)",
      "Maternity care and deliveries",
      "Skin, hair and nail problems",
      "Skin procedures",
    ],
    timings: "24 hours, all 7 days",
    experienceYears: "30+",
    languages: ["Marathi", "Hindi", "English"],
  },
];

/** The hospital has one doctor; pages present him directly. */
export const doctor = doctors[0];
