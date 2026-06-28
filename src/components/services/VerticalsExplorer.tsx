"use client";

import { Accordion } from "radix-ui";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DuotoneImage } from "@/components/ui/DuotoneImage";
import { Button } from "@/components/ui/Button";
import { epcVerticals } from "@/lib/content/services";

function Chevron() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0 text-ink-secondary transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[state=open]:rotate-180"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M6 9l6 6 6-6" strokeLinecap="square" />
    </svg>
  );
}

/** The services explorer — accordion (Radix), genuinely usable on ~380px.
 *  Each vertical expands to a graded image, description, and capability bullets. */
export function VerticalsExplorer() {
  return (
    <section className="section-y bg-paper">
      <Container className="flex flex-col gap-10">
        <SectionHeader index="02" label="Our verticals" title="Explore what we deliver." />
        <Accordion.Root type="single" collapsible defaultValue={epcVerticals[0].id} className="flex flex-col border-t border-steel">
          {epcVerticals.map((v, i) => (
            <Accordion.Item
              key={v.id}
              value={v.id}
              id={v.id}
              className="scroll-mt-28 border-b border-steel"
            >
              <Accordion.Header>
                <Accordion.Trigger className="group flex w-full items-center gap-4 py-6 text-left outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red">
                  <span className="label w-8 shrink-0 text-ink-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 font-display text-h3 font-medium text-ink-primary transition-colors group-hover:text-red-deep">
                    {v.label}
                  </span>
                  <Chevron />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden data-[state=open]:animate-[rt-accordion-down_0.28s_ease] data-[state=closed]:animate-[rt-accordion-up_0.22s_ease]">
                <div className="grid gap-6 pb-8 md:grid-cols-2 md:items-center">
                  <div className="relative order-1 aspect-[3/2] overflow-hidden rounded-md md:order-2">
                    <DuotoneImage src={v.image} alt="" fill grade="neutral" frame sizes="(max-width: 768px) 100vw, 50vw" />
                  </div>
                  <div className="order-2 flex flex-col gap-4 md:order-1">
                    <p className="text-body text-ink-secondary">{v.description}</p>
                    <ul className="flex flex-col gap-2">
                      {v.capabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-2.5 text-body text-ink-primary">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red" aria-hidden />
                          {cap}
                        </li>
                      ))}
                    </ul>
                    <Button href="/contact" variant="ghost" withArrow className="self-start px-0">
                      Discuss this capability
                    </Button>
                  </div>
                </div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </Container>
    </section>
  );
}
