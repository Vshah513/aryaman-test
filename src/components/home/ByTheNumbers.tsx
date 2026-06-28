import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Stat } from "@/components/ui/Stat";
import { BlueprintTexture } from "@/components/ui/BlueprintTexture";
import { leadershipYears } from "@/lib/content/home";

type Gauge = { value: number; suffix?: string; label: string };

/** Honest, structural metrics only — no project/client/revenue counts. */
const gauges: Gauge[] = [
  { value: 8, label: "EPC Verticals" },
  { value: 4, label: "Operational Bases" },
  { value: leadershipYears, suffix: "+", label: "Combined Leadership Years" },
  { value: 2025, label: "Year Incorporated" },
];

/** A short instrument tick-scale; the final tick is the live red mark. */
function TickScale() {
  return (
    <span className="flex items-end gap-1" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={i === 4 ? "h-3 w-px bg-red" : "h-2 w-px bg-steel-dark"}
        />
      ))}
    </span>
  );
}

/** Instrument-gauge readouts on ink (control-panel rhythm). Big mono figures
 *  count up to honest final values. */
export function ByTheNumbers() {
  return (
    <section className="section-y relative overflow-hidden bg-ink text-paper-primary">
      <BlueprintTexture variant="dark" className="opacity-30" />
      <Container className="relative z-10 flex flex-col gap-10">
        <SectionHeader index="05" label="By the numbers" title="Where we stand today." tone="paper" />

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-md border border-steel-dark bg-steel-dark sm:grid-cols-2 lg:grid-cols-4">
          {gauges.map((g, i) => (
            <div key={g.label} className="flex flex-col gap-6 bg-ink p-6 md:p-8">
              <div className="flex items-center justify-between">
                <span className="label text-paper-secondary">{String(i + 1).padStart(2, "0")}</span>
                <TickScale />
              </div>
              <Stat size="lg" tone="paper" value={g.value} suffix={g.suffix} label={g.label} />
            </div>
          ))}
        </div>

        <p className="text-[0.85rem] text-paper-secondary">
          Honest, structural metrics only — no project, client, or revenue counts.
          Combined leadership years reflect the team&apos;s prior experience.
        </p>
      </Container>
    </section>
  );
}
