import Link from "next/link";
import { altTelHref, siteConfig, telHref } from "@/config/site";
import { services } from "@/content/services";
import { Container } from "@/components/ui/section";

export function Footer() {
  const { contact } = siteConfig;
  return (
    <footer className="bg-forest-deep text-sage-ink relative overflow-hidden">
      <Container className="grid gap-12 pt-20 pb-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <p className="font-display text-paper max-w-xs text-3xl leading-tight">
            Your family&apos;s hospital, open day and night.
          </p>
          <a
            href={telHref}
            className="text-turmeric mt-6 inline-block text-lg font-semibold underline-offset-4 hover:underline"
          >
            {contact.phone}
          </a>
          <a href={altTelHref} className="hover:text-paper mt-1 block transition-colors">
            or {contact.altPhone}
          </a>
        </div>

        <FooterCol title="Visit">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="hover:text-paper transition-colors">
                {item.label}
              </Link>
            </li>
          ))}
        </FooterCol>

        <FooterCol title="Care">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services#${s.slug}`} className="hover:text-paper transition-colors">
                {s.title}
              </Link>
            </li>
          ))}
        </FooterCol>

        <FooterCol title="Open 24 × 7">
          {siteConfig.hours.map((t) => (
            <li key={t.label}>{t.label}</li>
          ))}
          <li className="pt-2">
            <address className="not-italic">
              <span className="text-paper block">{siteConfig.name}</span>
              {contact.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </li>
        </FooterCol>
      </Container>

      {/* Oversized wordmark bleeding off the bottom edge */}
      <div aria-hidden className="pointer-events-none select-none">
        <p className="wordmark-lift font-display text-paper/[0.07] -mb-[0.22em] text-center text-[26vw] leading-none italic">
          Omkar
        </p>
      </div>

      <div className="border-paper/10 absolute inset-x-0 bottom-0 border-t">
        <Container className="flex flex-wrap justify-between gap-2 py-5 text-sm">
          <span>
            © <CopyrightYear /> {siteConfig.name}
          </span>
          <span>OPD · IPD · OT · Delivery · Skin · Dental · 24×7 Emergency</span>
        </Container>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-turmeric mb-4 font-sans text-xs font-semibold tracking-[0.2em] uppercase">
        {title}
      </h2>
      <ul className="space-y-2 text-[15px]">{children}</ul>
    </div>
  );
}

async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}
