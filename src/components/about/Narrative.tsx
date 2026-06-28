import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { narrative } from "@/lib/content/about";
import { site } from "@/lib/site";

/** Clean left-aligned company narrative with real hierarchy (never justified). */
export function Narrative() {
  return (
    <section className="section-y bg-paper">
      <Container className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionHeader index="01" label="About us" title="A new venture, built on deep experience." />
        </div>
        <Reveal className="flex flex-col gap-5 md:col-span-8">
          {narrative.map((para, i) => (
            <p
              key={i}
              className={i === 0 ? "text-body-l text-ink-primary" : "text-body text-ink-secondary"}
            >
              {para}
            </p>
          ))}
          <div className="mt-2 flex flex-wrap gap-2">
            {site.registrations.map((reg) => (
              <Tag key={reg}>{reg}</Tag>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
