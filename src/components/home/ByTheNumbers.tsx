import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Stat } from "@/components/ui/Stat";

/** Honest, structural metrics only — no project/client/revenue counts. */
export function ByTheNumbers() {
  return (
    <section className="section-y bg-paper">
      <Container className="flex flex-col gap-10">
        <SectionHeader index="05" label="By the numbers" title="Where we stand today." />
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <Stat value={8} label="EPC Verticals" />
          <Stat value={4} label="Operational Bases" />
          <Stat value={5} label="Cities of Presence" />
          <Stat value={2025} label="Year Incorporated" />
        </div>
        <p className="text-[0.85rem] text-ink-muted">
          Honest, structural metrics only — no project, client, or revenue counts.
        </p>
      </Container>
    </section>
  );
}
