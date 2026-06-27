import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";

/** Quiet, hairline-separated registrations band: new-but-credible. */
export function TrustStrip() {
  return (
    <section className="border-y border-steel bg-paper">
      <Container className="flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
        <p className="text-[0.95rem] text-ink-secondary">A new venture, built on deep experience.</p>
        <ul className="flex flex-wrap items-center gap-x-7 gap-y-2">
          {site.registrations.map((reg) => (
            <li key={reg} className="label flex items-center gap-2 text-ink-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-red" aria-hidden />
              {reg}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
