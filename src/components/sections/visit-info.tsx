import { altTelHref, siteConfig, telHref, whatsappHref } from "@/config/site";
import { cn } from "@/lib/utils";
import { OpdStatus } from "@/components/ui/opd-status";

/** Dark green notice board: round-the-clock timings, wards and facilities. */
export function NoticeBoard({
  className,
  headingLevel = "h3",
}: {
  className?: string;
  /** h2 where the board sits directly under the page title. */
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <div className={cn("bg-forest text-paper relative p-8 sm:p-10", className)}>
      <div className="border-paper/15 flex flex-wrap items-center justify-between gap-4 border-b pb-5">
        <Heading className="text-paper text-2xl">Timings</Heading>
        <OpdStatus tone="forest" short />
      </div>
      <dl className="divide-paper/15 divide-y">
        {siteConfig.hours.map((t) => (
          <div
            key={t.label}
            className="grid gap-1 py-5 sm:grid-cols-[13rem_1fr] sm:items-baseline sm:gap-6"
          >
            <dt className="text-turmeric text-sm font-semibold tracking-[0.14em] uppercase">
              {t.label}
            </dt>
            <dd className="flex items-baseline gap-4">
              <span className="font-serif text-3xl font-medium tracking-wide lining-nums">
                {t.value}
              </span>
              <span className="text-sage-ink text-[0.7rem] font-semibold tracking-[0.24em] uppercase">
                All 7 days
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <div className="border-paper/15 grid gap-6 border-t pt-6 sm:grid-cols-2">
        <BoardList
          title="Wards"
          items={siteConfig.wards}
          level={headingLevel === "h2" ? "h3" : "h4"}
        />
        <BoardList
          title="Facilities"
          items={siteConfig.facilities}
          level={headingLevel === "h2" ? "h3" : "h4"}
        />
      </div>
    </div>
  );
}

function BoardList({
  title,
  items,
  level: Heading,
}: {
  title: string;
  items: readonly string[];
  level: "h3" | "h4";
}) {
  return (
    <div>
      <Heading className="text-sage-ink font-sans text-xs font-semibold tracking-[0.18em] uppercase">
        {title}
      </Heading>
      <ul className="mt-3 space-y-1.5 text-[15px]">
        {items.map((i) => (
          <li key={i} className="flex items-center gap-2.5">
            <span className="bg-turmeric size-1.5 shrink-0 rotate-45" aria-hidden />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

const rowClass = "grid gap-1 py-5 sm:grid-cols-[8rem_1fr]";
const labelClass = "text-clay text-sm font-semibold tracking-[0.16em] uppercase";

export function ContactDetails() {
  const { contact } = siteConfig;
  return (
    <dl className="divide-line border-line divide-y border-y">
      <div className={rowClass}>
        <dt className={labelClass}>Call</dt>
        <dd className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <a href={telHref} className="font-display text-forest text-2xl hover:underline">
            {contact.phone}
          </a>
          <a href={altTelHref} className="text-ink-soft hover:text-forest hover:underline">
            or {contact.altPhone}
          </a>
        </dd>
      </div>
      <div className={rowClass}>
        <dt className={labelClass}>WhatsApp</dt>
        <dd>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-forest hover:underline"
          >
            {contact.phone}
          </a>
        </dd>
      </div>
      <div className={rowClass}>
        <dt className={labelClass}>Visit</dt>
        <dd>
          <address className="not-italic">
            {siteConfig.name}
            {contact.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <a
            href={contact.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-forest decoration-clay-bright mt-2 inline-block font-semibold underline decoration-2 underline-offset-[6px]"
          >
            Get directions
          </a>
        </dd>
      </div>
      <div className={rowClass}>
        <dt className={labelClass}>Write</dt>
        <dd>
          <a href={`mailto:${contact.email}`} className="text-forest break-all hover:underline">
            {contact.email}
          </a>
        </dd>
      </div>
    </dl>
  );
}
