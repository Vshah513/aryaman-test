import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { pedigreeGroups, promoterRoots } from "@/lib/content/about";

/** The page's centerpiece. Leadership + Advisory groupings as text wordmarks we
 *  control (NOT logos), each framed as career history. Bios-ready: each org
 *  cell can later carry a name/title/photo without reshaping the layout. */
export function Pedigree() {
  return (
    <section className="section-y bg-ink text-paper-primary">
      <Container className="flex flex-col gap-10">
        <SectionHeader
          index="02"
          label="The proof is the people"
          title="Leadership & advisory pedigree."
          tone="paper"
        />

        <div className="grid gap-8 md:grid-cols-2">
          {pedigreeGroups.map((group, gi) => (
            <Reveal key={group.key} delay={gi * 80} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-h3 font-medium text-paper-primary">{group.title}</h3>
                <p className="text-body text-paper-secondary">{group.framing}</p>
              </div>
              <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-steel-dark bg-steel-dark sm:grid-cols-3">
                {group.orgs.map((org) => (
                  <li
                    key={org}
                    className="flex items-center justify-center bg-ink px-3 py-6 font-display text-h3 font-medium tracking-tight text-paper-primary"
                  >
                    {org}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <p className="text-body text-paper-secondary">{promoterRoots}</p>
        <p className="max-w-2xl text-[0.85rem] leading-relaxed text-paper-secondary">
          Presented as the career history of our leadership and advisory team —
          professional background, not partnerships, endorsements, or client
          relationships.
        </p>
      </Container>
    </section>
  );
}
