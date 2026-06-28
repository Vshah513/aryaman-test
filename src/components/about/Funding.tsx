import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { fundingPoints } from "@/lib/content/about";

/** Investor-facing, qualitative only — honest hedging, no invented figures. */
export function Funding() {
  return (
    <section className="section-y bg-paper">
      <Container className="flex flex-col gap-10">
        <SectionHeader index="06" label="For investors & partners" title="Funding & investment." />
        <p className="max-w-2xl text-body-l text-ink-secondary">
          RenovaTerra is backed by a blend of promoter equity and institutional
          interest, with initial discussions underway with potential clients and
          financial institutions.
        </p>
        <div className="grid gap-5 md:grid-cols-3">
          {fundingPoints.map((point, i) => (
            <Reveal key={point.title} delay={i * 70}>
              <Card className="flex h-full flex-col gap-3 p-6">
                <span className="label text-ink-muted">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-h3 font-medium text-ink-primary">{point.title}</h3>
                <p className="text-body text-ink-secondary">{point.body}</p>
              </Card>
            </Reveal>
          ))}
        </div>
        <Button href="/contact" withArrow className="self-start">
          Partner with us
        </Button>
      </Container>
    </section>
  );
}
