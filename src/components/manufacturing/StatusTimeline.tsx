import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { BlueprintTexture } from "@/components/ui/BlueprintTexture";
import { statusMilestones, type MilestoneState } from "@/lib/content/manufacturing";
import { cn } from "@/lib/utils";

function dotClass(state: MilestoneState) {
  if (state === "done") return "bg-red border-red";
  if (state === "active") return "bg-red border-red ring-4 ring-red/25";
  return "bg-ink border-steel-dark";
}

function StateBadge({ state }: { state: MilestoneState }) {
  const map: Record<MilestoneState, { label: string; cls: string }> = {
    done: { label: "Complete", cls: "border-red/40 text-red" },
    active: { label: "In progress", cls: "border-red text-red" },
    planned: { label: "Planned", cls: "border-steel-dark text-paper-secondary" },
  };
  const { label, cls } = map[state];
  return (
    <span className={cn("label inline-flex items-center rounded-sm border px-2 py-0.5", cls)}>{label}</span>
  );
}

/** Honest milestone timeline — clearly in-progress, momentum without overstatement. */
export function StatusTimeline() {
  return (
    <section className="section-y relative overflow-hidden bg-ink text-paper-primary">
      <BlueprintTexture variant="dark" className="opacity-40" />
      <Container className="relative z-10 flex flex-col gap-10">
        <SectionHeader index="02" label="Current status — manufacturing" title="Where the build stands today." tone="paper" />
        <ol className="flex flex-col">
          {statusMilestones.map((m, i) => {
            const isLast = i === statusMilestones.length - 1;
            return (
              <li key={m.title} className="grid grid-cols-[auto_1fr] gap-x-5">
                <div className="relative flex w-3.5 justify-center">
                  {!isLast && (
                    <span className="absolute bottom-0 left-1/2 top-2 w-px -translate-x-1/2 bg-steel-dark" aria-hidden />
                  )}
                  <span className={cn("relative mt-1 h-3.5 w-3.5 rounded-full border-2", dotClass(m.state))} aria-hidden />
                </div>
                <Reveal delay={i * 60} className={cn("flex flex-col gap-1", isLast ? "pb-0" : "pb-8")}>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-h3 font-medium text-paper-primary">{m.title}</h3>
                    <StateBadge state={m.state} />
                  </div>
                  <p className="text-body text-paper-secondary">{m.detail}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
