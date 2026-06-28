import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Marquee } from "@/components/ui/Marquee";
import { pedigreeOrgs } from "@/lib/content/home";

/** The honesty win: pedigree as career history, rendered as ink monochrome
 *  wordmarks WE typeset (NOT third-party brand logos) — running on a measured
 *  rail with an explicit non-endorsement caption. On paper for page rhythm. */
export function PedigreeStrip() {
  return (
    <section className="section-y bg-paper">
      <Container className="flex flex-col gap-8">
        <SectionHeader index="02" label="The proof is the people" title="Built by leaders with experience at" />
      </Container>

      {/* Measured rail — hairline top/bottom, ticked wordmarks, edge fades. */}
      <Reveal className="relative mt-8 border-y border-steel">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-[linear-gradient(to_right,var(--color-paper),transparent)] sm:w-28"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-[linear-gradient(to_left,var(--color-paper),transparent)] sm:w-28"
        />
        <Marquee speed={42} className="py-7">
          {pedigreeOrgs.map((org) => (
            <span key={org} className="flex items-center gap-7 pr-7">
              <span className="h-3 w-px shrink-0 bg-steel-strong" aria-hidden />
              <span className="font-display text-h3 font-medium tracking-tight text-ink-primary">{org}</span>
            </span>
          ))}
        </Marquee>
      </Reveal>

      <Container className="mt-8">
        <p className="max-w-2xl text-[0.85rem] leading-relaxed text-ink-secondary">
          Career history of our leadership and advisory team, presented as
          professional background — not as partnerships, endorsements, or client
          relationships.
        </p>
      </Container>
    </section>
  );
}
