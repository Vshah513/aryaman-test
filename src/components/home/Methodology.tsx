"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BlueprintTexture } from "@/components/ui/BlueprintTexture";
import { useScrollProgress } from "@/lib/hooks/useScrollProgress";
import { cn } from "@/lib/utils";
import { methodologySteps } from "@/lib/content/home";

/** Engineer → Procure → Construct → Commission as a scroll-linked stepper:
 *  a drawn progress line fills as the section passes through the viewport and
 *  red marks each reached stage. Competence through method, not claimed
 *  projects. Reduced motion shows the completed state. */
export function Methodology() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const n = methodologySteps.length;

  return (
    <section className="section-y relative overflow-hidden bg-ink text-paper-primary">
      <BlueprintTexture variant="dark" className="opacity-40" />
      <Container className="relative z-10 flex flex-col gap-10">
        <SectionHeader index="07" label="How we deliver" title="Competence through method." tone="paper" />

        <div ref={ref}>
          {/* Desktop: horizontal drawn rail with stage nodes. */}
          <div className="relative mb-8 hidden md:block">
            <div className="absolute inset-x-0 top-[7px] h-px bg-steel-dark" />
            <div
              className="absolute left-0 top-[7px] h-px bg-red transition-[width] duration-150 ease-out"
              style={{ width: `${progress * 100}%` }}
            />
            <div className="relative grid grid-cols-4">
              {methodologySteps.map((s, i) => {
                const reached = progress >= (i + 0.5) / n - 0.0001;
                return (
                  <div key={s.index} className="flex justify-center">
                    <span
                      className={cn(
                        "h-3.5 w-3.5 rounded-full border-2 transition-colors duration-200",
                        reached ? "border-red bg-red" : "border-steel-dark bg-ink",
                      )}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stage cards. */}
          <div className="grid gap-px overflow-hidden rounded-md border border-steel-dark bg-steel-dark md:grid-cols-4">
            {methodologySteps.map((s, i) => {
              const reached = progress >= (i + 0.5) / n - 0.0001;
              return (
                <div key={s.index} className="relative flex h-full flex-col gap-3 bg-ink p-6">
                  <span className="label flex items-center gap-2">
                    <span className={cn("transition-colors duration-200", reached ? "text-red" : "text-paper-secondary")}>
                      {s.index}
                    </span>
                    {i < n - 1 && (
                      <span className="text-paper-secondary" aria-hidden>
                        →
                      </span>
                    )}
                  </span>
                  <h3 className="font-display text-h3 font-medium text-paper-primary">{s.title}</h3>
                  <p className="text-body text-paper-secondary">{s.body}</p>
                  {/* Mobile reached accent. */}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute left-0 top-0 h-full w-0.5 origin-top bg-red transition-transform duration-300 md:hidden",
                      reached ? "scale-y-100" : "scale-y-0",
                    )}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
