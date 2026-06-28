import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { careerAreas } from "@/lib/content/career";

/** The seven career areas. Closes with an open-application nudge to the form. */
export function CareerAreas() {
  return (
    <section className="section-y bg-ink text-paper-primary">
      <Container className="flex flex-col gap-10">
        <SectionHeader index="02" label="Where you fit" title="Career areas." tone="paper" />
        <div className="grid gap-px overflow-hidden rounded-md border border-steel-dark bg-steel-dark sm:grid-cols-2 lg:grid-cols-3">
          {careerAreas.map((area, i) => (
            <Reveal key={area.title} delay={(i % 3) * 60}>
              <div className="flex h-full flex-col gap-2 bg-ink p-6">
                <span className="label text-paper-secondary">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-h3 font-medium text-paper-primary">{area.title}</h3>
                {area.note && <p className="text-body text-paper-secondary">{area.note}</p>}
              </div>
            </Reveal>
          ))}
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-body text-paper-secondary">
            A growing team — we welcome open applications across these areas.
          </p>
          <Button href="#apply" withArrow className="self-start">
            Apply now
          </Button>
        </div>
      </Container>
    </section>
  );
}
