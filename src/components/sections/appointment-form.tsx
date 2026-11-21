"use client";

import { useState, type FormEvent } from "react";
import { z } from "zod";
import { siteConfig, telHref } from "@/config/site";
import { services } from "@/content/services";
import { Button } from "@/components/ui/button";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter the patient's name."),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{9,14}$/, "Please enter a valid 10-digit mobile number."),
  visitFor: z.string(),
  date: z
    .string()
    .min(1, "Please choose a preferred date.")
    .refine((d) => d >= localToday(), "Please choose today or a later date."),
  message: z.string().trim().max(500).optional(),
});

/** Today's date as YYYY-MM-DD in the visitor's timezone. Call only in handlers. */
function localToday() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const fieldClass =
  "block w-full border-0 border-b-2 border-ink/25 bg-transparent px-0 py-2.5 text-lg outline-none transition-colors focus:border-forest aria-invalid:border-red-700";

/**
 * Appointment request. Sends the details to the hospital's WhatsApp number
 * (siteConfig.contact.whatsapp). If no number is configured, asks patients to call.
 */
export function AppointmentForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const whatsapp = siteConfig.contact.whatsapp;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const result = schema.safeParse(data);
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof Errors;
        next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    const v = result.data;
    const text = [
      `Appointment request – ${siteConfig.name}`,
      `Name: ${v.name}`,
      `Phone: ${v.phone}`,
      `Visit for: ${v.visitFor}`,
      `Preferred date: ${v.date}`,
      v.message ? `Note: ${v.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    if (whatsapp) {
      window.open(
        `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`,
        "_blank",
        "noopener",
      );
    }
    setSent(true);
  }

  // Fallback if the WhatsApp number is ever removed from siteConfig.
  if (sent && !whatsapp) {
    return (
      <div role="status" className="bg-sheet border-line border p-6">
        <p className="text-clay text-xs font-semibold tracking-[0.16em] uppercase">
          Online booking is not active yet.
        </p>
        <p className="text-ink-soft mt-2">
          To book an appointment, please call us. We are open 24 hours.
        </p>
        <a
          href={telHref}
          className="text-forest mt-3 inline-block text-lg font-semibold hover:underline"
        >
          {siteConfig.contact.phone}
        </a>
      </div>
    );
  }

  if (sent) {
    return (
      <div role="status" className="bg-sage border-forest border p-6">
        <p className="text-clay text-xs font-semibold tracking-[0.16em] uppercase">
          Thank you. WhatsApp has opened with your request.
        </p>
        <p className="mt-2">
          Please press send in WhatsApp. We will confirm your appointment time shortly.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="text-forest mt-3 cursor-pointer font-semibold hover:underline"
        >
          Book another appointment
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-7">
      <div>
        <label
          htmlFor="name"
          className="text-clay text-xs font-semibold tracking-[0.16em] uppercase"
        >
          Patient name
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          className={fieldClass}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name && (
          <p id="name-error" className="mt-1 text-sm text-red-700">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="phone"
          className="text-clay text-xs font-semibold tracking-[0.16em] uppercase"
        >
          Mobile number
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          className={fieldClass}
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "phone-error" : undefined}
        />
        {errors.phone && (
          <p id="phone-error" className="mt-1 text-sm text-red-700">
            {errors.phone}
          </p>
        )}
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label
            htmlFor="visitFor"
            className="text-clay text-xs font-semibold tracking-[0.16em] uppercase"
          >
            Visit for
          </label>
          {/* Emergencies are not booked: patients are told to call or come straight in. */}
          <select id="visitFor" name="visitFor" className={fieldClass}>
            {services
              .filter((s) => s.slug !== "emergency")
              .map((s) => (
                <option key={s.slug}>{s.title}</option>
              ))}
            <option>Other</option>
          </select>
        </div>
        <div>
          <label
            htmlFor="date"
            className="text-clay text-xs font-semibold tracking-[0.16em] uppercase"
          >
            Preferred date
          </label>
          <input
            id="date"
            name="date"
            type="date"
            onFocus={(e) => (e.currentTarget.min = localToday())}
            className={fieldClass}
            aria-invalid={!!errors.date}
            aria-describedby={errors.date ? "date-error" : undefined}
          />
          {errors.date && (
            <p id="date-error" className="mt-1 text-sm text-red-700">
              {errors.date}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="text-clay text-xs font-semibold tracking-[0.16em] uppercase"
        >
          Problem / note <span className="text-ink-soft font-normal">(optional)</span>
        </label>
        <textarea id="message" name="message" rows={3} maxLength={500} className={fieldClass} />
      </div>

      <Button type="submit" className="w-full sm:w-auto">
        Send appointment request
      </Button>
      <p className="text-ink-soft text-sm">
        Your request opens in WhatsApp. In an emergency, don&apos;t wait for a reply: call{" "}
        <a href={telHref} className="text-forest font-semibold hover:underline">
          {siteConfig.contact.phone}
        </a>{" "}
        or come straight in. We are open 24 hours.
      </p>
    </form>
  );
}
