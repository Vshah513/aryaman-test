import { Button } from "@/components/ui/Button";
import { BlueprintTexture } from "@/components/ui/BlueprintTexture";

/** Two distinct paths — client and investor/partner — replacing the old
 *  repeated tagline band. Split panel: red-accented client / ink investor.
 *  Shared across Home, About, and later pages. */
export function DualCTA() {
  return (
    <section className="grid md:grid-cols-2">
      <div className="relative overflow-hidden bg-paper px-6 py-16 sm:px-10 md:py-24">
        <BlueprintTexture className="opacity-40" />
        <div className="relative z-10 mx-auto flex max-w-md flex-col gap-5">
          <span className="label text-red-deep">For clients</span>
          <h2 className="font-display text-h2 font-semibold text-ink-primary">Let&apos;s build it together.</h2>
          <p className="text-body text-ink-secondary">
            Government bodies, PSUs, and private developers — tell us about your
            project and how we can deliver it.
          </p>
          <Button href="/contact" withArrow className="self-start">
            Enquire now
          </Button>
        </div>
      </div>

      <div className="relative overflow-hidden bg-ink px-6 py-16 text-paper-primary sm:px-10 md:py-24">
        <BlueprintTexture variant="dark" className="opacity-40" />
        <div className="relative z-10 mx-auto flex max-w-md flex-col gap-5">
          <span className="label text-paper-secondary">For investors &amp; partners</span>
          <h2 className="font-display text-h2 font-semibold text-paper-primary">Partner with our momentum.</h2>
          <p className="text-body text-paper-secondary">
            Institutions, OEMs, and technology partners — explore where
            RenovaTerra is headed and how to join.
          </p>
          <Button
            href="/contact"
            variant="secondary"
            withArrow
            className="self-start border-steel-dark text-paper-primary hover:bg-paper hover:text-ink"
          >
            Partner with us
          </Button>
        </div>
      </div>
    </section>
  );
}
