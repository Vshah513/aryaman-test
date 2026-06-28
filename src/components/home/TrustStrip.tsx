import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

/** Thin registrations rail: the marks read as instrument readouts — mono
 *  labels, hairline dividers, a small red measurement tick on each. No boxes. */
export function TrustStrip() {
  return (
    <section className="border-y border-steel bg-paper">
      <Container className="flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between">
        <p className="text-[0.9rem] text-ink-secondary">A new venture, built on deep experience.</p>
        <ul className="-mx-4 flex flex-wrap items-center sm:mx-0">
          {site.registrations.map((reg, i) => (
            <li
              key={reg}
              className={cn(
                "flex items-center gap-2.5 px-4 py-1",
                i > 0 && "border-l border-steel",
              )}
            >
              <span className="h-3 w-px shrink-0 bg-red" aria-hidden />
              <span className="label text-ink-primary">{reg}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
