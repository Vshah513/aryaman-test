import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { capabilities } from "@/lib/content/home";

/** Four pillars on ink. Anchor target for the hero's "Explore Capabilities". */
export function Capabilities() {
  return (
    <section id="capabilities" className="section-y scroll-mt-24 bg-ink text-paper-primary">
      <Container className="flex flex-col gap-10">
        <SectionHeader index="04" label="Why RenovaTerra" title="Distinctive capabilities." tone="paper" />
        <div className="grid gap-px overflow-hidden rounded-md border border-steel-dark bg-steel-dark md:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c, i) => (
            <Reveal key={c.index} delay={i * 70}>
              <div className="flex h-full flex-col gap-3 bg-ink p-6">
                <span className="label text-red">{c.index}</span>
                <h3 className="font-display text-h3 font-medium text-paper-primary">{c.title}</h3>
                <p className="text-body text-paper-secondary">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
