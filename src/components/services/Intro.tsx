import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

/** EPC intro — turnkey across the spectrum; precision, safety, speed. */
export function Intro() {
  return (
    <section className="section-y bg-paper">
      <Container className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <SectionHeader
            index="01"
            label="What we do"
            title="Turnkey EPC across the infrastructure spectrum."
          />
        </div>
        <Reveal className="flex flex-col gap-5 md:col-span-7">
          <p className="text-body-l text-ink-secondary">
            We deliver turnkey engineering, procurement, and construction across
            the infrastructure spectrum — built for India&apos;s development
            goals and the needs of emerging markets.
          </p>
          <p className="text-body text-ink-secondary">
            Our work is defined by precision, safety, and speed: disciplined
            engineering, safe execution, and dependable delivery.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
