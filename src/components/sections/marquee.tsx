const items = [
  "Open 24 hours",
  "Fever & infections",
  "Accidents & injuries",
  "Blood pressure & diabetes",
  "Deliveries",
  "OT surgeries",
  "Dental treatment",
  "Skin problems",
  "Dressing & minor procedures",
  "ECG & X-ray",
  "Indoor admission",
  "Ambulance",
];

/** Slow band listing what we treat. Duplicated once so the loop is seamless. */
export function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li
          key={t}
          className="font-display flex items-center text-2xl whitespace-nowrap italic sm:text-3xl"
        >
          <span className="px-6 sm:px-8">{t}</span>
          <span className="text-turmeric text-lg not-italic">✻</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Conditions we treat" className="bg-forest text-paper overflow-hidden py-6">
      <div className="animate-marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
