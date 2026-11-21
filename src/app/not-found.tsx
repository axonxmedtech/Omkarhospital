import { Arrow, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";

export default function NotFound() {
  return (
    <Container className="py-28">
      <p className="font-display text-clay text-2xl italic">(404)</p>
      <h1 className="mt-4 max-w-3xl text-5xl leading-[0.95] sm:text-7xl">
        This page <em className="text-forest">isn&apos;t here.</em>
      </h1>
      <p className="text-ink-soft mt-6 text-lg">The link may be old, or the address mistyped.</p>
      <ButtonLink href="/" className="mt-10">
        Back to the home page <Arrow />
      </ButtonLink>
    </Container>
  );
}
