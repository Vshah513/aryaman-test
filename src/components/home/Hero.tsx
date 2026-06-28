"use client";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { BlueprintTexture } from "@/components/ui/BlueprintTexture";
import { DuotoneImage } from "@/components/ui/DuotoneImage";
import { RevealText } from "@/components/ui/RevealText";
import { homeImages } from "@/lib/content/home";
import { useParallax } from "@/lib/hooks/useParallax";

/** The page's quiet anchor: a full-bleed graded infrastructure photograph under
 *  an ink scrim, a line-mask headline reveal, a faint blueprint grid + scanline,
 *  and one small mono HUD. Red is reserved for the primary CTA. */
export function Hero() {
  const offset = useParallax(0.12, 90);

  return (
    <section className="relative flex min-h-[92svh] items-center overflow-hidden bg-ink text-paper-primary">
      {/* Background: graded photo (parallax), oversized so the shift never gaps. */}
      <div
        aria-hidden
        className="absolute inset-x-0 -top-[8%] h-[116%]"
        style={{ transform: `translate3d(0, ${offset}px, 0)` }}
      >
        <DuotoneImage
          src={homeImages.hero}
          alt=""
          fill
          priority
          sizes="100vw"
          grade="neutral"
          className="object-cover"
        />
      </div>

      {/* Ink scrim — darkest at the left/bottom where the text sits. No neon. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(100deg,rgba(10,14,23,0.94)_0%,rgba(10,14,23,0.72)_38%,rgba(10,14,23,0.34)_72%,rgba(10,14,23,0.2)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,14,23,0.85),transparent_45%)]"
      />
      <BlueprintTexture variant="dark" className="opacity-30" />

      {/* Faint scanline — the single moving instrument detail. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-paper-primary/[0.08] [animation:rt-scanline_7s_linear_infinite]" />
      </div>

      {/* Content */}
      <Container className="relative z-10 flex flex-col gap-7 pb-28 pt-36">
        <span className="label flex items-center gap-2 text-paper-secondary">
          <span className="h-1.5 w-1.5 rounded-full bg-red" aria-hidden />
          EPC · Sustainable Aluminium · Vertically Integrated
        </span>

        <RevealText
          lines={["Engineering Tomorrow,", "Delivering Today."]}
          className="max-w-4xl font-display text-display font-semibold leading-[1.04] tracking-tight text-paper-primary"
        />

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

      {/* Mono HUD — instrument readout. Hidden on small screens to stay composed. */}
      <div
        aria-hidden
        className="absolute bottom-10 right-12 z-10 hidden flex-col items-end gap-1.5 border-r border-steel-dark pr-4 text-right lg:flex"
      >
        <span className="label text-paper-secondary">22.5726°N · 88.3639°E</span>
        <span className="label text-paper-secondary/80">REGISTERED · KOLKATA</span>
        <span className="label mt-1 text-paper-primary">INCORPORATED 2025</span>
      </div>
    </section>
  );
}
