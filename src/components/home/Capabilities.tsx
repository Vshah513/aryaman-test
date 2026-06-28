import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { BlueprintTexture } from "@/components/ui/BlueprintTexture";
import { DuotoneImage } from "@/components/ui/DuotoneImage";
import { capabilities, homeImages } from "@/lib/content/home";

/** Four pillars on paper — restrained (it follows the loud bento + band).
 *  Hairline divider system + a faint material background image. Anchor target
 *  for the hero's "Explore Capabilities". */
export function Capabilities() {
  return (
    <section id="capabilities" className="section-y relative scroll-mt-24 overflow-hidden bg-paper">
      <div aria-hidden className="absolute inset-0 opacity-[0.05]">
        <DuotoneImage src={homeImages.capabilities} alt="" fill sizes="100vw" grade="neutral" className="object-cover" />
      </div>
      <BlueprintTexture className="opacity-40" />

      <Container className="relative z-10 flex flex-col gap-10">
        <SectionHeader index="04" label="Why RenovaTerra" title="Distinctive capabilities." />

        <div className="grid divide-y divide-steel border-y border-steel md:grid-cols-4 md:divide-x md:divide-y-0">
          {capabilities.map((c, i) => (
            <Reveal key={c.index} delay={i * 60}>
              <div className="group relative flex h-full flex-col gap-3 p-6 md:p-8">
                <span className="label text-ink-muted transition-colors duration-300 group-hover:text-red-deep">
                  {c.index}
                </span>
                <h3 className="font-display text-h3 font-medium text-ink-primary">{c.title}</h3>
                <p className="text-body text-ink-secondary">{c.body}</p>
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-red transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
