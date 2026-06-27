"use client";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { BlueprintTexture } from "@/components/ui/BlueprintTexture";
import { useParallax } from "@/lib/hooks/useParallax";

/** Full-bleed ink hero with blueprint motif, ambient glow, and slow parallax.
 *  Photo-ready: a duotone <DuotoneImage fill /> can replace the texture layer
 *  later without touching the content. Subhead copy is DRAFTED — fact-check. */
export function Hero() {
  const offset = useParallax(0.15, 100);

  return (
    <section className="relative flex min-h-[92svh] items-center overflow-hidden bg-ink text-paper-primary">
      <div aria-hidden className="absolute inset-0" style={{ transform: `translate3d(0, ${offset}px, 0)` }}>
        <BlueprintTexture variant="dark" withMarkers className="opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_72%_-10%,rgba(229,52,42,0.18),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(85%_60%_at_15%_115%,rgba(43,56,84,0.55),transparent_60%)]" />
      </div>

      <Container className="relative z-10 flex flex-col gap-7 pb-24 pt-36">
        <span className="label flex items-center gap-2 text-paper-secondary">
          <span className="h-1.5 w-1.5 rounded-full bg-red" aria-hidden />
          EPC · Sustainable Aluminium · Vertically Integrated
        </span>
        <h1 className="max-w-4xl font-display text-display font-semibold leading-[1.04] tracking-tight">
          Engineering Tomorrow,
          <br />
          Delivering Today.
        </h1>
        <p className="max-w-xl text-body-l text-paper-secondary">
          A DPIIT-recognised EPC and sustainable-aluminium manufacturing company —
          engineering India&apos;s infrastructure across power, water, renewables,
          rail, and beyond.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button href="/contact" size="lg" withArrow>
            Enquire Now
          </Button>
          <Button
            href="#capabilities"
            variant="secondary"
            size="lg"
            className="border-steel-dark text-paper-primary hover:bg-paper hover:text-ink"
          >
            Explore Capabilities
          </Button>
        </div>
      </Container>
    </section>
  );
}
