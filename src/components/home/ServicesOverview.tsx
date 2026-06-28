import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { DuotoneImage } from "@/components/ui/DuotoneImage";
import { cn } from "@/lib/utils";
import { services } from "@/lib/site";

/** Asymmetric bento span per vertical (desktop 12-col). Power is the feature
 *  tile; International closes as a full-width banner. */
const layout: Record<string, string> = {
  power: "md:col-span-6 md:row-span-2",
  water: "md:col-span-3",
  renewable: "md:col-span-3",
  railway: "md:col-span-6",
  smart: "md:col-span-4",
  civil: "md:col-span-4",
  "oil-gas": "md:col-span-4",
  international: "md:col-span-12",
};

const shortTitle: Record<string, string> = {
  power: "Power",
  water: "Water & Wastewater",
  renewable: "Renewable Energy",
  railway: "Railway Infrastructure",
  smart: "Smart Infrastructure",
  civil: "Civil & Industrial",
  "oil-gas": "Oil & Gas",
  international: "International EPC",
};

const tag = (id: string) => (id === "oil-gas" ? "OIL & GAS" : id.toUpperCase());

/** The showpiece: 8 EPC verticals as an asymmetric bento of graded ink tiles.
 *  Hover = image zoom + red hairline draw + "More details"; mono "01 / POWER"
 *  index. Ink section so it reads as the page's loud moment. */
export function ServicesOverview() {
  return (
    <section className="section-y bg-ink text-paper-primary">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            index="03"
            label="EPC Services"
            title="Turnkey delivery across the infrastructure spectrum."
            tone="paper"
          />
          <Button
            href="/epc-services"
            variant="secondary"
            withArrow
            className="self-start border-steel-dark text-paper-primary hover:bg-paper hover:text-ink"
          >
            All services
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:auto-rows-[200px] md:grid-cols-12">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 4) * 60} className={cn("min-h-[230px] md:min-h-0", layout[s.id])}>
              <Link
                href={s.href}
                className="group relative flex h-full flex-col justify-end overflow-hidden rounded-md border border-steel-dark bg-ink p-6"
              >
                <DuotoneImage
                  src={s.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  grade="neutral"
                  className="object-cover opacity-90 transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,14,23,0.92)_0%,rgba(10,14,23,0.45)_55%,rgba(10,14,23,0.28)_100%)]"
                />

                <span className="label absolute left-6 top-6 z-10 text-paper-secondary">
                  {String(i + 1).padStart(2, "0")} / {tag(s.id)}
                </span>

                <div className="relative z-10 flex flex-col gap-2">
                  <h3 className="font-display text-h3 font-medium text-paper-primary">{shortTitle[s.id] ?? s.label}</h3>
                  <span className="label flex items-center gap-2 text-paper-primary opacity-0 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:-translate-y-1 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
                    More details
                    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </div>

                <span
                  aria-hidden
                  className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-red transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-within:scale-x-100"
                />
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
