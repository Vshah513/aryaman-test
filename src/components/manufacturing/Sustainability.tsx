import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { sustainabilityPoints } from "@/lib/content/manufacturing";

/** Green-aluminium / decarbonization as STATED INTENT (no certs claimed). */
export function Sustainability() {
  return (
    <section className="section-y bg-ink text-paper-primary">
      <Container className="flex flex-col gap-10">
        <SectionHeader index="05" label="Sustainability" title="Green aluminium, by intent." tone="paper" />
        <div className="grid gap-px overflow-hidden rounded-md border border-steel-dark bg-steel-dark md:grid-cols-3">
          {sustainabilityPoints.map((p, i) => (
            <Reveal key={p.title} delay={i * 70}>
              <div className="flex h-full flex-col gap-3 bg-ink p-6">
                <span className="label text-red">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-h3 font-medium text-paper-primary">{p.title}</h3>
                <p className="text-body text-paper-secondary">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="max-w-2xl text-[0.85rem] text-paper-secondary">
          Stated intent and design direction — not a claim of certifications or
          standards not yet held.
        </p>
      </Container>
    </section>
  );
}
