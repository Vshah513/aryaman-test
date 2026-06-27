import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { pedigreeOrgs } from "@/lib/content/home";

/** The honesty win: pedigree as career history, rendered as text wordmarks we
 *  control (NOT third-party logos), with an explicit non-endorsement caption. */
export function PedigreeStrip() {
  return (
    <section className="section-y bg-ink text-paper-primary">
      <Container className="flex flex-col gap-8">
        <SectionHeader
          index="02"
          label="The proof is the people"
          title="Built by leaders with experience at"
          tone="paper"
        />
        <Reveal>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-steel-dark bg-steel-dark sm:grid-cols-3 lg:grid-cols-7">
            {pedigreeOrgs.map((org) => (
              <li
                key={org}
                className="flex items-center justify-center bg-ink px-4 py-7 font-display text-h3 font-medium tracking-tight text-paper-primary"
              >
                {org}
              </li>
            ))}
          </ul>
        </Reveal>
        <p className="max-w-2xl text-[0.85rem] leading-relaxed text-paper-secondary">
          Career history of our leadership and advisory team, presented as
          professional background — not as partnerships, endorsements, or client
          relationships.
        </p>
      </Container>
    </section>
  );
}
