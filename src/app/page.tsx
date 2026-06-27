import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { BlueprintTexture } from "@/components/ui/BlueprintTexture";
import { site } from "@/lib/site";

/**
 * Temporary placeholder home for Phase 0. The real homepage is Phase 1.
 * Opens with a dark hero band so the transparent header reads correctly.
 */
export default function Home() {
  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden bg-ink text-paper-primary">
      <BlueprintTexture variant="dark" withMarkers className="opacity-50" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_70%_-10%,rgba(229,52,42,0.16),transparent_55%)]"
      />
      <Container className="relative z-10 flex flex-col gap-8 py-32">
        <span className="label flex items-center gap-2 text-paper-secondary">
          <span className="h-1.5 w-1.5 rounded-full bg-red" aria-hidden />
          Phase 0 · Design System Foundation
        </span>
        <h1 className="max-w-4xl font-display text-display font-semibold leading-[1.04] tracking-tight">
          Engineering Tomorrow,
          <br />
          Delivering Today.
        </h1>
        <p className="max-w-xl text-body-l text-paper-secondary">
          The RenovaTerra design system and global shell are live. Page builds
          (Home, About, EPC Services, Manufacturing, Career, Contact) follow in
          the next phases.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Button href="/style-guide" size="lg" withArrow>
            View the style guide
          </Button>
          <Button href="/contact" variant="secondary" size="lg" className="text-paper-primary hover:bg-paper hover:text-ink">
            Enquire Now
          </Button>
        </div>
        <p className="text-[0.85rem] text-paper-secondary/80">
          {site.legalName} — {site.registeredCity}
        </p>
      </Container>
    </section>
  );
}
