import type { Service } from "@/types";
import opdImage from "@/assets/images/opd-stethoscope.jpg";
import emergencyImage from "@/assets/images/examination-room.jpg";
import ipdImage from "@/assets/images/ipd-hospital-bed.jpg";
import skinImage from "@/assets/images/skin-care.jpg";
import dentalImage from "@/assets/images/dental-chair.jpg";
import otImage from "@/assets/images/ot-surgery.jpg";
import deliveryImage from "@/assets/images/delivery-newborn.jpg";

export const services: Service[] = [
  {
    slug: "opd",
    title: "OPD Consultation",
    summary: "See the doctor at any hour for illness, check-ups and follow-ups.",
    description: [
      "Our out-patient department (OPD) is open 24 hours. The doctor examines you, explains what is wrong and prescribes treatment you can take at home.",
      "If you need an ECG, an X-ray or admission, the doctor will guide you on the next step. Medicines are available at the hospital pharmacy.",
    ],
    includesTitle: "What's included",
    includes: [
      "Consultation for fever, cold, cough and infections",
      "Blood pressure and diabetes check-ups",
      "ECG and X-ray when needed",
      "Pharmacy in the hospital",
      "Follow-up visits after treatment",
    ],
    image: opdImage,
    imageAlt: "Stethoscope and pen resting on a medical form",
  },
  {
    slug: "ipd",
    title: "IPD (Indoor Admission)",
    summary: "Admission in general, private or special wards, with care day and night.",
    description: [
      "When a patient needs closer observation or treatment such as IV fluids and injections, we admit them to our in-patient department (IPD).",
      "Patients are admitted for medical, surgical, maternity and accident cases. The doctor checks on them regularly and nursing staff look after them around the clock.",
    ],
    includesTitle: "What's included",
    includes: [
      "General, private and special wards",
      "Regular doctor rounds",
      "24-hour nursing care",
      "IV fluids, injections and monitoring",
    ],
    image: ipdImage,
    imageAlt: "A made hospital bed with flowers on the side table",
  },
  {
    slug: "skin",
    title: "Skin Care",
    summary: "Treatment and procedures for skin, hair and nail problems by Dr. Bapusaheb Ingale.",
    description: [
      "Skin problems can be uncomfortable and affect confidence. Dr. Bapusaheb Ingale examines the skin, finds the cause and suggests treatment that suits you, including skin procedures done at the hospital.",
    ],
    includesTitle: "Common problems we treat",
    includes: [
      "Acne and pimples",
      "Fungal infections, ringworm and itching",
      "Eczema, allergies and rashes",
      "Psoriasis",
      "Pigmentation and dark spots",
      "Hair fall and dandruff",
      "Nail infections",
      "Skin procedures",
    ],
    image: skinImage,
    imageAlt: "Woman applying cream to her face",
  },
  {
    slug: "dental",
    title: "Dental Care",
    summary: "Implants, root canals, braces, smile designing and more, here at the hospital.",
    description: [
      "Complete dental care is available at the hospital, from root canals to implants, braces and smile designing, so you can get it close to home.",
    ],
    includesTitle: "Treatments available",
    includes: [
      "Dental implants",
      "Full mouth rehabilitation",
      "Root canal treatment (RCT)",
      "Braces & aligners",
      "Smile designing",
      "Child dentistry",
      "Teeth whitening",
      "Crowns & bridges",
      "Laser dental treatment",
    ],
    image: dentalImage,
    imageAlt: "A dental chair and equipment in a bright clinic",
  },
  {
    slug: "ot",
    title: "Operation Theatre (OT)",
    summary: "Surgeries in the hospital's own operation theatre, with admission for recovery.",
    description: [
      "Surgeries are done in the hospital's operation theatre. After the operation, patients recover in our wards with regular doctor rounds and 24-hour nursing care.",
    ],
    includesTitle: "What's included",
    includes: [
      "Operation theatre in the hospital",
      "Admission for recovery after surgery",
      "Dressing and follow-up after surgery",
    ],
    image: otImage,
    imageAlt: "A surgeon in scrubs and mask preparing the operating room",
  },
  {
    slug: "delivery",
    title: "Delivery & Maternity",
    summary: "Care for mothers through pregnancy, delivery and the days after.",
    description: [
      "Mothers are cared for through pregnancy and delivery, and stay in our wards to rest and recover after the baby is born.",
    ],
    includesTitle: "What's included",
    includes: [
      "Pregnancy check-ups",
      "Delivery at the hospital",
      "Care for mother and baby after delivery",
    ],
    image: deliveryImage,
    imageAlt: "A nurse holding a newborn baby in a hospital nursery",
  },
  {
    slug: "emergency",
    title: "Emergency & Accident Care",
    summary: "Open 24 hours for accidents, injuries and emergencies, with an ambulance.",
    description: [
      "Accidents and emergencies do not keep office hours. The hospital is open day and night, and emergency and accident cases are attended to at any hour.",
      "Call the hospital for the ambulance if the patient needs to be brought in.",
    ],
    includesTitle: "What's available",
    includes: [
      "Accident and injury care",
      "Dressing and minor procedures",
      "ECG",
      "X-ray",
      "Ambulance",
    ],
    image: emergencyImage,
    imageAlt: "A clean treatment room with an examination bed",
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)!;

export const numerals = ["i.", "ii.", "iii.", "iv.", "v.", "vi.", "vii.", "viii."];
