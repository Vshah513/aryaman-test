import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/** Dual-engine positioning centerpiece: EPC (white) + Manufacturing (ink),
 *  with a center "vertically integrated" rule. Manufacturing copy is framed at
 *  its true stage (land acquired → construction). */
export function DualEngine() {
  return (
    <section className="section-y bg-paper">
      <Container className="flex flex-col gap-10">
        <SectionHeader
          index="01"
          label="What we do"
          title="Two engines. One vertically integrated company."
        />
        <Reveal className="relative grid gap-5 md:grid-cols-2">
          <Card interactive className="flex flex-col gap-5 p-8">
            <span className="label text-ink-muted">Engine 01</span>
            <h3 className="font-display text-h2 font-semibold text-ink-primary">EPC Services</h3>
            <p className="text-body text-ink-secondary">
              Turnkey engineering, procurement, and construction across the
              infrastructure spectrum — power, water, renewables, rail, smart
              infrastructure, and more.
            </p>
            <Button href="/epc-services" variant="ghost" withArrow className="mt-auto self-start px-0">
              Explore EPC services
            </Button>
          </Card>

          <Card interactive className="flex flex-col gap-5 border-ink bg-ink p-8 text-paper-primary">
            <span className="label text-paper-secondary">Engine 02</span>
            <h3 className="font-display text-h2 font-semibold text-paper-primary">
              Sustainable Aluminium Manufacturing
            </h3>
            <p className="text-body text-paper-secondary">
              Vertically integrated aluminium manufacturing — land acquired and
              progressing toward construction, with technology and OEM
              partnerships formalized.
            </p>
            <Button
              href="/manufacturing"
              variant="ghost"
              withArrow
              className="mt-auto self-start px-0 text-red hover:text-red"
            >
              Explore manufacturing
            </Button>
          </Card>

          <div className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block">
            <span className="label rounded-sm border border-steel-strong bg-paper px-3 py-1.5 text-ink-secondary">
              Vertically integrated
            </span>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
