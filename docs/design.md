# Omkar Hospital — Design & Content Notes

## Decisions

- **Hospital type:** OPD + IPD (not multi-specialty).
- **Doctor:** Dr. Bapusaheb Ingale (MBBS), 30+ years; general practice, accident, surgical, maternity and skin cases. Speaks Marathi, Hindi, English. The site has one doctor only.
- **Hospital:** Shikrapur, Tal. Shirur, Dist. Pune. Open 24×7 for OPD, emergency and IPD. General, private and special wards. Pharmacy, ECG, X-ray, ambulance, dressing & minor procedures, skin procedures.
- **Theme — "Doctor's letterhead":** forest green `#17402F` on cream paper `#F6F1E7`, one clay accent `#8F4A17`. Fonts: Fraunces (display, italics for emphasis) + Instrument Sans (body). Tokens in `src/app/globals.css`.
- **Signature elements:** arch-shaped photo frames, pulsing "Open 24×7" badge, ℞ marks and ruled prescription lines, rotating rubber-stamp seal, conditions marquee, the doctor shown as a letterhead with a large "30+" margin figure, green timings notice board, numbered editorial section headings, oversized footer wordmark.
- **Motion (CSS only, off for reduced-motion):** continuous: ECG trace, swinging IV drip, floating motifs, rotating stamp, marquee. Scroll-driven (Chrome/Edge/Safari 26+; static elsewhere): stethoscope draws itself, bed rolls to the IV stand, hero photo drift, headings rise, letterheads tilt in, section backgrounds open like hospital doors, ECG blip beside section numbers, syringe scroll meter (≥1400px). Wayfinding: a green "Now in · 02 Services" strip hangs below the header (`src/components/layout/scroll-guide.tsx`); sections opt in with `data-section` + `data-index`.
- **Avoid:** equal 3-card rows, icon tiles, gradients, badges, invented stats.
- **Pages:** Home, About Us, Services (OPD, IPD, Skin, Dental, OT, Delivery & Maternity, Emergency & Accident), Doctor, Contact (details, timings, appointment form, map).

## Before launch (TODO)

- Confirm the spelling "Karanje Nagar 1" and add the PIN code (`src/config/site.ts`).
- Add the doctor's Medical Council registration number (hospital will share).
- Replace initials with the doctor's photo and stock images with real hospital photos (hospital will share).
- Confirm who provides dental treatment, and the dental/OT/delivery details listed.
- Confirm the wording of service descriptions with the doctor, especially maternity and surgical care (currently mentioned only, without detail).
- The Emergency service reuses the treatment-room stock photo until real photos arrive.

## Image credits

All images are **CC0 1.0 (public domain)** — free for commercial use, no attribution required. Found via Openverse.

| File (`src/assets/images/`) | Source                                                               |
| --------------------------- | -------------------------------------------------------------------- |
| `opd-stethoscope.jpg`       | https://www.rawpixel.com/image/5903891                               |
| `examination-room.jpg`      | https://www.rawpixel.com/image/5905562                               |
| `ipd-hospital-bed.jpg`      | https://wordpress.org/photos/photo/8266470866/ (sreejagroups)        |
| `caring-hands.jpg`          | https://stocksnap.io/photo/caregiver-nurse-PMZZ7WLOAJ (Direct Media) |
| `skin-care.jpg`             | https://stocksnap.io/photo/woman-skin-JF6DZWDDO3 (Authentic Stock)   |

| `hospital-ward.jpg` (hero) | https://www.rawpixel.com/image/5922690 |
| `dental-chair.jpg` | https://stocksnap.io/photo/chair-dentist-3J10QN5PTS |
| `ot-surgery.jpg` | https://www.rawpixel.com/image/3393900 |
| `delivery-newborn.jpg` | https://www.rawpixel.com/image/8708746 |

Stock photos illustrate services only; none depict the actual doctors or hospital.
