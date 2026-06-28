import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DuotoneImage } from "@/components/ui/DuotoneImage";
import { Reveal } from "@/components/ui/Reveal";
import { homeImages, homeImageAlt } from "@/lib/content/home";

type Engine = {
  index: string;
  href: string;
  image: string;
  alt: string;
  title: string;
  body: string;
  cta: string;
};

const engines: Engine[] = [
  {
    index: "ENGINE 01",
    href: "/epc-services",
    image: homeImages.engineEpc,
    alt: homeImageAlt.engineEpc,
    title: "EPC Services",
    body: "Turnkey engineering, procurement, and construction across the infrastructure spectrum — power, water, renewables, rail, smart infrastructure, and more.",
    cta: "Explore EPC services",
  },
  {
    index: "ENGINE 02",
    href: "/manufacturing",
    image: homeImages.engineAluminium,
    alt: homeImageAlt.engineAluminium,
    title: "Sustainable Aluminium Manufacturing",
    body: "Vertically integrated aluminium manufacturing — land acquired and progressing toward construction, with technology and OEM partnerships formalized.",
    cta: "Explore manufacturing",
  },
];

/** Positioning centerpiece: two image-led panels (EPC + aluminium) joined by a
 *  hairline seam node. Each panel expands on hover/focus to reveal its line +
 *  link; the whole panel is the link. Manufacturing copy stays at its true
 *  stage (land acquired → construction). */
export function DualEngine() {
  return (
    <section className="section-y bg-paper">
      <Container className="flex flex-col gap-10">
        <SectionHeader
          index="01"
          label="What we do"
          title="Two engines. One vertically integrated company."
        />

        <Reveal className="relative grid gap-px overflow-hidden rounded-md bg-steel-dark md:grid-cols-2">
          {engines.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden bg-ink p-8 text-paper-primary md:min-h-[520px]"
            >
              <DuotoneImage
                src={e.image}
                alt={e.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                grade="neutral"
                className="object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,14,23,0.93)_0%,rgba(10,14,23,0.55)_52%,rgba(10,14,23,0.28)_100%)]"
              />

              <div className="relative z-10 flex flex-col gap-4">
                <span className="label text-paper-secondary">{e.index}</span>
                <h3 className="font-display text-h2 font-semibold text-paper-primary">{e.title}</h3>
                <p className="max-w-md text-body text-paper-secondary transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100">
                  {e.body}
                </p>
                <span className="label flex items-center gap-2 text-paper-primary">
                  {e.cta}
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </div>

              {/* Red hairline draws across the foot on hover — the live signal. */}
              <span
                aria-hidden
                className="absolute bottom-0 left-0 h-0.5 w-full origin-left scale-x-0 bg-red transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-within:scale-x-100"
              />
            </Link>
          ))}

          {/* Seam node — clean connector joining the two engines (desktop only). */}
          <span
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 rounded-sm border border-steel-strong bg-paper px-3 py-1.5 md:block"
          >
            <span className="label text-ink-secondary">Vertically integrated</span>
          </span>
        </Reveal>
      </Container>
    </section>
  );
}
