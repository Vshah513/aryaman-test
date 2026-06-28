import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { techPartnerships } from "@/lib/content/manufacturing";

/** Technology & OEM partnerships — formalized, described at true stage only. */
export function Partnerships() {
  return (
    <section className="section-y bg-paper">
      <Container className="flex flex-col gap-10">
        <SectionHeader index="04" label="Partnerships" title="Technology & OEM tie-ups." />
        <div className="grid gap-5 md:grid-cols-3">
          {techPartnerships.map((p, i) => (
            <Reveal key={p.title} delay={i * 70}>
              <Card className="flex h-full flex-col gap-3 p-6">
                <span className="label text-ink-muted">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-h3 font-medium text-ink-primary">{p.title}</h3>
                <p className="text-body text-ink-secondary">{p.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>
        <p className="text-[0.85rem] text-ink-muted">
          Partnerships formalized for critical components — described at their current stage.
        </p>
      </Container>
    </section>
  );
}
