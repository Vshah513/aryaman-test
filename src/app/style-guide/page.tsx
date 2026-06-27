import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { Stat } from "@/components/ui/Stat";
import { Reveal } from "@/components/ui/Reveal";
import { BlueprintTexture } from "@/components/ui/BlueprintTexture";
import { DuotoneImage } from "@/components/ui/DuotoneImage";
import { Input } from "@/components/ui/form/Input";
import { Textarea } from "@/components/ui/form/Textarea";
import { Select } from "@/components/ui/form/Select";
import { FileUpload } from "@/components/ui/form/FileUpload";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Style Guide",
  description: "RenovaTerra design system — tokens and components.",
};

/* ----------------------------------------------------------------- data --- */

const swatchGroups = [
  {
    group: "Anchors",
    items: [
      { name: "Ink", hex: "#0A0E17", className: "bg-ink", ring: false },
      { name: "Ink Raised", hex: "#131A28", className: "bg-ink-raised", ring: false },
      { name: "Paper", hex: "#F6F4F0", className: "bg-paper", ring: true },
      { name: "White", hex: "#FFFFFF", className: "bg-white", ring: true },
    ],
  },
  {
    group: "Accent",
    items: [
      { name: "Signal Red", hex: "#E5342A", className: "bg-red", ring: false },
      { name: "Red Deep", hex: "#C42A22", className: "bg-red-deep", ring: false },
    ],
  },
  {
    group: "Steel / hairlines",
    items: [
      { name: "Steel Dark", hex: "#2B3854", className: "bg-steel-dark", ring: false },
      { name: "Steel", hex: "#D9DCE3", className: "bg-steel", ring: true },
      { name: "Steel Strong", hex: "#C2C8D4", className: "bg-steel-strong", ring: true },
    ],
  },
];

const textTokens = [
  { name: "ink-primary", hex: "#141925", on: "paper", ratio: "14.0:1", verdict: "AA ✓" },
  { name: "ink-secondary", hex: "#5A6473", on: "paper", ratio: "5.5:1", verdict: "AA ✓" },
  { name: "ink-muted", hex: "#8A92A1", on: "paper", ratio: "2.9:1", verdict: "Decorative / large only" },
  { name: "red-deep", hex: "#C42A22", on: "paper", ratio: "5.0:1", verdict: "AA ✓ (small red text)" },
  { name: "red", hex: "#E5342A", on: "paper", ratio: "3.8:1", verdict: "Large text only" },
  { name: "paper-primary", hex: "#F6F4F0", on: "ink", ratio: "16.9:1", verdict: "AA ✓" },
  { name: "paper-secondary", hex: "#AEB6C4", on: "ink", ratio: "9.1:1", verdict: "AA ✓" },
  { name: "white on red-deep", hex: "#FFFFFF", on: "red-deep", ratio: "5.7:1", verdict: "AA ✓ (buttons)" },
  { name: "white on red", hex: "#FFFFFF", on: "red", ratio: "4.3:1", verdict: "Large/bold only — avoid small" },
];

const typeScale = [
  { name: "Display XL", cls: "text-display font-display font-semibold", sample: "Engineering Tomorrow", meta: "Space Grotesk 600 · 40 → 88 · −2% tracking" },
  { name: "H1", cls: "text-h1 font-display font-semibold", sample: "Built like a system", meta: "Space Grotesk 600 · 32 → 56" },
  { name: "H2", cls: "text-h2 font-display font-semibold", sample: "Sustainable aluminium, vertically integrated", meta: "Space Grotesk 600 · 26 → 40" },
  { name: "H3", cls: "text-h3 font-display font-medium", sample: "Power, Transmission & Substations", meta: "Space Grotesk 500 · 20 → 28" },
  { name: "Body Large", cls: "text-body-l text-ink-secondary", sample: "Confident, precise, grounded. Active voice, short sentences, zero buzzword salad.", meta: "Inter · 18 → 20" },
  { name: "Body", cls: "text-body text-ink-secondary", sample: "Engineer-to-engineer credibility meets investor-grade clarity. Specific over generic, never breathless.", meta: "Inter · 16 → 17" },
  { name: "Label", cls: "label text-ink-secondary", sample: "01 / POWER", meta: "Space Mono · 13 · uppercase, tracked" },
];

const roleOptions = [
  { value: "engineering", label: "Engineering & Design" },
  { value: "execution", label: "Project Execution & Site Management" },
  { value: "quality", label: "Quality Control & Safety" },
  { value: "manufacturing", label: "Manufacturing Operations" },
  { value: "procurement", label: "Procurement & SCM" },
];

/* ------------------------------------------------------------- helpers --- */

function Section({
  index,
  label,
  title,
  tone = "ink",
  children,
}: {
  index: string;
  label: string;
  title: string;
  tone?: "ink" | "paper";
  children: ReactNode;
}) {
  return (
    <section className={cn("section-y", tone === "paper" && "bg-ink text-paper-primary")}>
      <Container className="flex flex-col gap-12">
        <SectionHeader index={index} label={label} title={title} tone={tone} />
        {children}
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- page --- */

export default function StyleGuidePage() {
  return (
    <>
      {/* Hero — dark, so the transparent header reads correctly */}
      <section className="relative flex min-h-[60vh] items-end overflow-hidden bg-ink text-paper-primary">
        <BlueprintTexture variant="dark" withMarkers className="opacity-50" />
        <Container className="relative z-10 flex flex-col gap-5 pb-16 pt-36">
          <span className="label flex items-center gap-2 text-paper-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-red" aria-hidden />
            Phase 0 · Design System Lock
          </span>
          <h1 className="max-w-3xl font-display text-display font-semibold leading-[1.04] tracking-tight">
            The RenovaTerra System
          </h1>
          <p className="max-w-xl text-body-l text-paper-secondary">
            Engineered Minimalism, a quiet blueprint motif, and institutional
            rigor — every token and component the later pages inherit.
          </p>
        </Container>
      </section>

      {/* Colors */}
      <Section index="01" label="Foundations" title="Color">
        <div className="flex flex-col gap-10">
          {swatchGroups.map((group) => (
            <div key={group.group} className="flex flex-col gap-4">
              <h3 className="label text-ink-muted">{group.group}</h3>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {group.items.map((c) => (
                  <div key={c.name} className="flex flex-col gap-2">
                    <div
                      className={cn(
                        "h-24 rounded-md",
                        c.className,
                        c.ring && "ring-1 ring-inset ring-steel",
                      )}
                    />
                    <div className="flex items-baseline justify-between">
                      <span className="text-[0.9rem] font-medium text-ink-primary">{c.name}</span>
                      <span className="label text-ink-muted">{c.hex}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Contrast table */}
          <div className="flex flex-col gap-4">
            <h3 className="label text-ink-muted">Text contrast — WCAG AA audit</h3>
            <div className="overflow-hidden rounded-md border border-steel">
              <table className="w-full border-collapse text-left text-[0.9rem]">
                <thead>
                  <tr className="bg-white">
                    <th className="label px-4 py-3 font-normal text-ink-muted">Token</th>
                    <th className="label px-4 py-3 font-normal text-ink-muted">On</th>
                    <th className="label px-4 py-3 font-normal text-ink-muted">Ratio</th>
                    <th className="label px-4 py-3 font-normal text-ink-muted">Verdict</th>
                  </tr>
                </thead>
                <tbody>
                  {textTokens.map((t) => (
                    <tr key={t.name} className="border-t border-steel">
                      <td className="px-4 py-3 font-medium text-ink-primary">{t.name}</td>
                      <td className="px-4 py-3 text-ink-secondary">{t.on}</td>
                      <td className="px-4 py-3 tabular-nums text-ink-secondary">{t.ratio}</td>
                      <td className="px-4 py-3 text-ink-secondary">{t.verdict}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Section>

      {/* Typography */}
      <Section index="02" label="Foundations" title="Typography">
        <div className="flex flex-col divide-y divide-steel">
          {typeScale.map((t) => (
            <div key={t.name} className="flex flex-col gap-3 py-6 md:flex-row md:items-baseline md:gap-10">
              <div className="flex w-44 shrink-0 flex-col gap-1">
                <span className="text-[0.9rem] font-medium text-ink-primary">{t.name}</span>
                <span className="text-[0.8rem] text-ink-muted">{t.meta}</span>
              </div>
              <p className={cn("min-w-0 text-ink-primary", t.cls)}>{t.sample}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Spacing & radius */}
      <Section index="03" label="Foundations" title="Spacing & radius">
        <div className="grid gap-12 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h3 className="label text-ink-muted">4px base scale</h3>
            <div className="flex flex-col gap-2">
              {[4, 8, 12, 16, 24, 32, 48, 64, 96].map((s) => (
                <div key={s} className="flex items-center gap-4">
                  <span className="label w-12 text-ink-muted">{s}</span>
                  <div className="h-3 rounded-sm bg-red-deep" style={{ width: `${s}px` }} />
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="label text-ink-muted">Radius — square / architectural</h3>
            <div className="flex flex-wrap gap-6">
              {[
                { name: "sm · 4px", cls: "rounded-sm" },
                { name: "md · 6px", cls: "rounded-md" },
                { name: "0 · surfaces", cls: "rounded-none" },
              ].map((r) => (
                <div key={r.name} className="flex flex-col items-center gap-2">
                  <div className={cn("h-20 w-20 border border-steel-strong bg-white", r.cls)} />
                  <span className="label text-ink-muted">{r.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Buttons */}
      <Section index="04" label="Components" title="Buttons">
        <div className="flex flex-col gap-8">
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="primary" withArrow>Enquire Now</Button>
            <Button variant="secondary" withArrow>Partner with us</Button>
            <Button variant="ghost" withArrow>Explore capabilities</Button>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
            <Button disabled>Disabled</Button>
          </div>
        </div>
      </Section>

      {/* Cards + section header */}
      <Section index="05" label="Components" title="Cards & section headers">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { i: "01", t: "Power", d: "HV transmission lines, substations, electrical & telecom infrastructure." },
            { i: "02", t: "Renewable Energy", d: "Solar, hybrid and emerging clean-power systems for decarbonized power." },
            { i: "03", t: "Railway Infrastructure", d: "Electrification and related infra for modernizing India's rail network." },
          ].map((c) => (
            <Card key={c.i} interactive className="flex flex-col gap-4 p-6">
              <SectionHeader index={c.i} label="Vertical" as="h3" title={c.t} />
              <p className="text-body text-ink-secondary">{c.d}</p>
              <Button variant="ghost" href="/style-guide" withArrow className="self-start px-0">
                More details
              </Button>
            </Card>
          ))}
        </div>
      </Section>

      {/* Tags */}
      <Section index="06" label="Components" title="Tags">
        <div className="flex flex-wrap gap-3">
          {["DPIIT-recognised", "MSME-registered", "Incorporated 2025", "Turnkey EPC", "Vertically integrated"].map(
            (t) => (
              <Tag key={t}>{t}</Tag>
            ),
          )}
        </div>
      </Section>

      {/* Stats — on ink */}
      <Section index="07" label="Components" title="Stats — count up on scroll" tone="paper">
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <Stat value={8} suffix="" label="EPC Verticals" tone="paper" />
            <Stat value={4} label="Operational Bases" tone="paper" />
            <Stat value={5} label="Cities" tone="paper" />
            <Stat value={2025} label="Incorporated" tone="paper" />
          </div>
          <p className="text-[0.85rem] text-paper-secondary">
            Demo figures. Live pages use honest metrics only — verticals, bases,
            year incorporated, combined leadership experience. Never fabricated
            project/client/revenue counts.
          </p>
        </div>
      </Section>

      {/* Forms */}
      <Section index="08" label="Components" title="Form primitives">
        <Card className="p-6 md:p-10">
          <form className="grid gap-5 md:grid-cols-2">
            <Input id="sg-name" label="Full name" placeholder="Your name" required />
            <Input id="sg-email" type="email" label="Email address" placeholder="you@company.com" required />
            <Input id="sg-phone" label="Phone number" placeholder="+91 …" />
            <Select
              id="sg-role"
              label="Applying for role"
              placeholder="Select a role"
              options={roleOptions}
            />
            <FileUpload id="sg-resume" label="Upload resume" accept=".pdf,.doc,.docx" className="md:col-span-2" />
            <Textarea
              id="sg-message"
              label="Message"
              placeholder="Tell us about your enquiry"
              className="md:col-span-2"
            />
            <Input id="sg-error" label="Error state" defaultValue="not-an-email" error="Enter a valid email address." className="md:col-span-2" />
            <div className="md:col-span-2">
              <Button type="button" withArrow>Send message</Button>
            </div>
          </form>
        </Card>
      </Section>

      {/* Imagery — duotone */}
      <Section index="09" label="Foundations" title="Imagery — single duotone grade">
        <div className="grid gap-6 md:grid-cols-2">
          <figure className="flex flex-col gap-3">
            <div className="relative aspect-[3/2] overflow-hidden rounded-md">
              <DuotoneImage src="/images/towers.svg" alt="Transmission towers at dusk" fill grade="neutral" frame />
            </div>
            <figcaption className="label text-ink-muted">Neutral grade · shadows → ink, highlights → paper</figcaption>
          </figure>
          <figure className="flex flex-col gap-3">
            <div className="relative aspect-[3/2] overflow-hidden rounded-md">
              <DuotoneImage src="/images/solar.svg" alt="Solar panel array" fill grade="signature" frame />
            </div>
            <figcaption className="label text-ink-muted">Signature grade · ink ↔ red (sparing)</figcaption>
          </figure>
        </div>
        <p className="text-[0.85rem] text-ink-muted">
          Placeholder SVG artwork — real cinematic photography replaces these in
          later phases. The grade makes even stock look art-directed.
        </p>
      </Section>

      {/* Blueprint + motion */}
      <Section index="10" label="Foundations" title="Blueprint motif & motion">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="relative h-64 overflow-hidden rounded-md border border-steel bg-paper">
            <BlueprintTexture withMarkers />
            <div className="relative z-10 flex h-full items-center justify-center">
              <span className="label text-ink-secondary">Hairline grid · coordinate markers</span>
            </div>
          </div>
          <Reveal className="flex h-64 items-center justify-center rounded-md border border-steel bg-white">
            <div className="flex flex-col items-center gap-2 text-center">
              <span className="font-display text-h3 font-medium text-ink-primary">Reveal on scroll</span>
              <span className="text-[0.85rem] text-ink-muted">
                Fade + rise · staggered · respects prefers-reduced-motion
              </span>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
