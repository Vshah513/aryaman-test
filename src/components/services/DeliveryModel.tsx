import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { BlueprintTexture } from "@/components/ui/BlueprintTexture";
import { methodologySteps } from "@/lib/content/home";

/** EPC delivery model — Engineer → Procure → Construct → Commission.
 *  Competence shown through method, not claimed finished projects. */
export function DeliveryModel() {
  return (
    <section className="section-y relative overflow-hidden bg-ink text-paper-primary">
      <BlueprintTexture variant="dark" className="opacity-40" />
      <Container className="relative z-10 flex flex-col gap-10">
        <SectionHeader index="03" label="How we deliver" title="The EPC delivery model." tone="paper" />
        <div className="grid gap-px overflow-hidden rounded-md border border-steel-dark bg-steel-dark md:grid-cols-4">
          {methodologySteps.map((step, i) => (
            <Reveal key={step.index} delay={i * 70}>
              <div className="flex h-full flex-col gap-3 bg-ink p-6">
                <span className="label flex items-center gap-2 text-red">
                  {step.index}
                  {i < methodologySteps.length - 1 && (
                    <span className="text-paper-secondary" aria-hidden>→</span>
                  )}
                </span>
                <h3 className="font-display text-h3 font-medium text-paper-primary">{step.title}</h3>
                <p className="text-body text-paper-secondary">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
