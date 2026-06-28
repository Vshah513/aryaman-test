"use client";

import { Container } from "@/components/ui/Container";
import { DuotoneImage } from "@/components/ui/DuotoneImage";
import { homeImages, homeImageAlt } from "@/lib/content/home";
import { useParallax } from "@/lib/hooks/useParallax";

/** Full-bleed cinematic rhythm break — a single graded molten-metal photograph
 *  with one monumental statement. No cards, no columns: pure material + scale. */
export function ImageBand() {
  const offset = useParallax(0.1, 80);

  return (
    <section className="relative flex min-h-[58svh] items-center overflow-hidden bg-ink text-paper-primary md:min-h-[68svh]">
      <div
        aria-hidden
        className="absolute inset-x-0 -top-[8%] h-[116%]"
        style={{ transform: `translate3d(0, ${offset}px, 0)` }}
      >
        <DuotoneImage
          src={homeImages.band}
          alt={homeImageAlt.band}
          fill
          sizes="100vw"
          grade="neutral"
          className="object-cover"
        />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(100deg,rgba(10,14,23,0.9)_0%,rgba(10,14,23,0.6)_45%,rgba(10,14,23,0.35)_100%)]"
      />

      <Container className="relative z-10 flex flex-col gap-5 py-20">
        <span className="label flex items-center gap-2 text-paper-secondary">
          <span className="h-1.5 w-1.5 rounded-full bg-red" aria-hidden />
          Material · Manufacturing · Method
        </span>
        <h2 className="max-w-3xl font-display text-h1 font-semibold leading-tight text-paper-primary">
          We build the physical backbone of a nation.
        </h2>
      </Container>
    </section>
  );
}
