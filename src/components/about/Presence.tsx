import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { IndiaMap } from "@/components/shared/IndiaMap";
import { indiaPath, presenceLocations } from "@/lib/content/home";
import { currentStatus } from "@/lib/content/about";

/** Presence map + locations, plus an honest Current Status note (momentum). */
export function Presence() {
  return (
    <section className="section-y bg-paper">
      <Container className="flex flex-col gap-10">
        <SectionHeader
          index="03"
          label="Our presence"
          title="Headquartered in Kolkata. Operating nationwide."
        />

        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <Reveal className="relative mx-auto w-full max-w-sm">
            <IndiaMap locations={presenceLocations} path={indiaPath} />
          </Reveal>

          <Reveal>
            <ul className="flex flex-col divide-y divide-steel">
              {presenceLocations.map((loc) => (
                <li key={loc.city} className="flex items-baseline justify-between gap-4 py-4">
                  <div className="flex flex-col gap-0.5">
                    <span className="flex items-center gap-2 font-display text-h3 font-medium text-ink-primary">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${loc.role === "Registered Office" ? "bg-red" : "bg-ink"}`}
                        aria-hidden
                      />
                      {loc.city}
                    </span>
                    <span className="text-[0.85rem] text-ink-secondary">{loc.role}</span>
                  </div>
                  <span className="label text-ink-muted">{loc.coord}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal>
          <div className="rounded-md border border-steel bg-white p-6">
            <span className="label text-ink-muted">Current status — manufacturing</span>
            <p className="mt-2 max-w-3xl text-body text-ink-secondary">{currentStatus}</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
