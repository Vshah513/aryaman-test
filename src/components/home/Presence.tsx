"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { BlueprintTexture } from "@/components/ui/BlueprintTexture";
import { IndiaMap } from "@/components/shared/IndiaMap";
import { cn } from "@/lib/utils";
import { indiaPath, presenceLocations } from "@/lib/content/home";

/** National-network module: a stylized India map and a coordinate list working
 *  as one synced unit. Hover/tap a city in either — its pin pulses, its beam
 *  highlights, its coordinates animate in. */
export function Presence() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="section-y relative overflow-hidden bg-paper">
      <BlueprintTexture className="opacity-40" />
      <Container className="relative z-10 flex flex-col gap-10">
        <SectionHeader index="06" label="Our presence" title="Headquartered in Kolkata. Operating nationwide." />

        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <Reveal className="relative mx-auto w-full max-w-sm">
            <IndiaMap locations={presenceLocations} path={indiaPath} activeCity={active} onActivate={setActive} />
          </Reveal>

          <Reveal>
            <ul className="flex flex-col border-y border-steel">
              {presenceLocations.map((loc) => {
                const isHQ = loc.role === "Registered Office";
                const isActive = active === loc.city;
                return (
                  <li key={loc.city} className="border-t border-steel first:border-t-0">
                    <button
                      type="button"
                      onMouseEnter={() => setActive(loc.city)}
                      onMouseLeave={() => setActive(null)}
                      onFocus={() => setActive(loc.city)}
                      onBlur={() => setActive(null)}
                      onClick={() => setActive(isActive ? null : loc.city)}
                      className={cn(
                        "flex w-full items-baseline justify-between gap-4 py-4 pl-4 pr-1 text-left transition-colors duration-200",
                        isActive ? "bg-white" : "bg-transparent",
                      )}
                    >
                      <span className="relative flex flex-col gap-0.5">
                        <span
                          aria-hidden
                          className={cn(
                            "absolute -left-4 top-1/2 h-7 w-0.5 -translate-y-1/2 origin-center bg-red transition-transform duration-300",
                            isActive ? "scale-y-100" : "scale-y-0",
                          )}
                        />
                        <span className="flex items-center gap-2.5 font-display text-h3 font-medium text-ink-primary">
                          <span
                            className={cn("h-1.5 w-1.5 rounded-full", isHQ ? "bg-red" : "bg-ink")}
                            aria-hidden
                          />
                          {loc.city}
                          {isHQ && <span className="label text-ink-muted">HQ</span>}
                        </span>
                        <span className="pl-4 text-[0.85rem] text-ink-secondary">{loc.role}</span>
                      </span>
                      <span className={cn("label transition-colors duration-200", isActive ? "text-red-deep" : "text-ink-muted")}>
                        {loc.coord}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        <p className="text-[0.85rem] text-ink-muted">Stylized representation — not to scale.</p>
      </Container>
    </section>
  );
}
