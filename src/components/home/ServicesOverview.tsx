import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Grid } from "@/components/ui/Grid";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/lib/site";

/** All 8 EPC verticals as a teaser grid (1-col mobile → 4×2 desktop). Mono
 *  index + title + blurb + onward link. Real photography lands in Phase 3. */
export function ServicesOverview() {
  return (
    <section className="section-y bg-paper">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            index="03"
            label="EPC Services"
            title="Turnkey delivery across the infrastructure spectrum."
          />
          <Button href="/epc-services" variant="secondary" withArrow className="self-start">
            All services
          </Button>
        </div>
        <Grid>
          {services.map((s, i) => (
            <Reveal key={s.href} delay={(i % 4) * 70} className="col-span-4 md:col-span-3">
              <Card interactive className="flex h-full flex-col gap-4 p-6">
                <span className="label text-ink-muted">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-h3 font-medium text-ink-primary">{s.label}</h3>
                <p className="text-body text-ink-secondary">{s.blurb}</p>
                <Button href={s.href} variant="ghost" withArrow className="mt-auto self-start px-0">
                  More details
                </Button>
              </Card>
            </Reveal>
          ))}
        </Grid>
      </Container>
    </section>
  );
}
