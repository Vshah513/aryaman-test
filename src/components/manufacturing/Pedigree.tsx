import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { pedigreeGroups } from "@/lib/content/about";

/** Aluminium-ecosystem pedigree (reuses the About advisory grouping).
 *  Career-history framing, text wordmarks, non-endorsement caption. */
export function Pedigree() {
  const advisory = pedigreeGroups.find((g) => g.key === "advisory");
  if (!advisory) return null;

  return (
    <section className="section-y bg-paper">
      <Container className="flex flex-col gap-8">
        <SectionHeader index="03" label="The proof is the people" title="Pedigree in the aluminium ecosystem." />
        <Reveal className="flex flex-col gap-6">
          <p className="max-w-2xl text-body-l text-ink-secondary">{advisory.framing}</p>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-steel bg-steel sm:grid-cols-4">
            {advisory.orgs.map((org) => (
              <li
                key={org}
                className="flex items-center justify-center bg-white px-3 py-7 font-display text-h3 font-medium tracking-tight text-ink-primary"
              >
                {org}
              </li>
            ))}
          </ul>
        </Reveal>
        <p className="max-w-2xl text-[0.85rem] leading-relaxed text-ink-muted">
          Presented as the career history of our advisory and management team —
          professional background, not partnerships, endorsements, or client
          relationships.
        </p>
      </Container>
    </section>
  );
}
