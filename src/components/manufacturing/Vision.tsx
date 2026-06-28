import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { manufacturingVision } from "@/lib/content/manufacturing";

/** Vision — vertically integrated aluminium; how it complements the EPC arm. */
export function Vision() {
  return (
    <section className="section-y bg-paper">
      <Container className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <SectionHeader index="01" label="The vision" title="One company, two engines." />
        </div>
        <Reveal className="flex flex-col gap-5 md:col-span-7">
          {manufacturingVision.map((para, i) => (
            <p key={i} className={i === 0 ? "text-body-l text-ink-primary" : "text-body text-ink-secondary"}>
              {para}
            </p>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
