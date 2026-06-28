import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";

/** "Sectors we serve" — honesty replacement for the old client-logo strip.
 *  These are sectors, NOT a claim of completed clients or projects. */
const sectors = [
  "Power & Energy",
  "Water & Wastewater",
  "Renewable Energy",
  "Railways",
  "Urban & Smart Infrastructure",
  "Civil & Industrial",
  "Oil & Gas",
  "International Markets",
];

export function SectorsMatrix() {
  return (
    <section className="section-y bg-paper">
      <Container className="flex flex-col gap-8">
        <SectionHeader index="04" label="Sectors we serve" title="Where we deliver." />
        <Reveal>
          <div className="flex flex-wrap gap-3">
            {sectors.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
        </Reveal>
        <p className="text-[0.85rem] text-ink-muted">
          Sectors we serve — not a claim of completed clients or projects.
        </p>
      </Container>
    </section>
  );
}
