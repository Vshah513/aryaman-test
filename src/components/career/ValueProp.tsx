import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { careerIntro, careerAudience, valueProps } from "@/lib/content/career";

/** Why join — value proposition. Growing-team framing, no fabricated counts. */
export function ValueProp() {
  return (
    <section className="section-y bg-paper">
      <Container className="flex flex-col gap-12">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionHeader index="01" label="Why join" title="Build the future, with purpose." />
          </div>
          <Reveal className="flex flex-col gap-4 md:col-span-7">
            <p className="text-body-l text-ink-secondary">{careerIntro}</p>
            <p className="text-body text-ink-muted">{careerAudience}</p>
          </Reveal>
        </div>

        <div className="grid gap-px overflow-hidden rounded-md border border-steel bg-steel md:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((v, i) => (
            <Reveal key={v.title} delay={i * 70}>
              <div className="flex h-full flex-col gap-3 bg-white p-6">
                <span className="label text-red-deep">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-h3 font-medium text-ink-primary">{v.title}</h3>
                <p className="text-body text-ink-secondary">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
