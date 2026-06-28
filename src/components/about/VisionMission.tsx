import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { vision, mission } from "@/lib/content/about";

/** Designed two-panel vision + mission (not two stray paragraphs). */
export function VisionMission() {
  return (
    <section className="section-y bg-ink text-paper-primary">
      <Container className="flex flex-col gap-10">
        <SectionHeader index="04" label="Direction" title="Vision & mission." tone="paper" />
        <div className="grid gap-px overflow-hidden rounded-md border border-steel-dark bg-steel-dark md:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col gap-4 bg-ink p-8">
              <span className="label text-red">Vision</span>
              <p className="font-display text-h3 font-medium leading-snug text-paper-primary">{vision}</p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="flex h-full flex-col gap-4 bg-ink p-8">
              <span className="label text-red">Mission</span>
              <p className="font-display text-h3 font-medium leading-snug text-paper-primary">{mission}</p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
