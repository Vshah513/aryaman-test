import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { coreValues, type CoreValue } from "@/lib/content/about";

function ValueIcon({ name }: { name: CoreValue["icon"] }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "square" as const,
    strokeLinejoin: "round" as const,
    className: "h-6 w-6",
    "aria-hidden": true,
  };
  switch (name) {
    case "spark":
      return (
        <svg {...common}>
          <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
        </svg>
      );
    case "leaf":
      return (
        <svg {...common}>
          <path d="M5 19c0-8 6-13 14-13 0 8-5 14-13 14M5 19c2-4 5-6 9-7" />
        </svg>
      );
    case "gauge":
      return (
        <svg {...common}>
          <path d="M4 19a8 8 0 1 1 16 0M12 19l4-6" />
        </svg>
      );
  }
}

/** Four core values with refined icons + mono index. */
export function CoreValues() {
  return (
    <section className="section-y bg-paper">
      <Container className="flex flex-col gap-10">
        <SectionHeader index="05" label="What we stand for" title="Core values." />
        <div className="grid gap-px overflow-hidden rounded-md border border-steel bg-steel md:grid-cols-2 lg:grid-cols-4">
          {coreValues.map((v, i) => (
            <Reveal key={v.index} delay={i * 70}>
              <div className="flex h-full flex-col gap-4 bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="text-red-deep">
                    <ValueIcon name={v.icon} />
                  </span>
                  <span className="label text-ink-muted">{v.index}</span>
                </div>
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
