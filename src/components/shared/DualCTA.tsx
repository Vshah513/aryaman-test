import { Button } from "@/components/ui/Button";
import { BlueprintTexture } from "@/components/ui/BlueprintTexture";
import { DuotoneImage } from "@/components/ui/DuotoneImage";
import { homeImages, homeImageAlt } from "@/lib/content/home";

/** Two distinct paths — client and investor/partner. The client side is
 *  image-led with the red action; the investor side is ink + blueprint with a
 *  ghost action. Shared across Home, About, and later pages. */
export function DualCTA() {
  return (
    <section className="grid md:grid-cols-2">
      {/* Client — material behind, red action */}
      <div className="relative flex min-h-[440px] flex-col justify-center overflow-hidden bg-ink px-6 py-20 text-paper-primary sm:px-10 md:min-h-[500px] md:py-28">
        <DuotoneImage
          src={homeImages.ctaClient}
          alt={homeImageAlt.ctaClient}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          grade="neutral"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(105deg,rgba(10,14,23,0.93)_0%,rgba(10,14,23,0.7)_55%,rgba(10,14,23,0.45)_100%)]"
        />
        <div className="relative z-10 mx-auto flex w-full max-w-md flex-col gap-5">
          <span className="label text-red">For clients</span>
          <h2 className="font-display text-h1 font-semibold leading-tight text-paper-primary">
            Let&apos;s build it together.
          </h2>
          <p className="text-body-l text-paper-secondary">
            Government bodies, PSUs, and private developers — tell us about your
            project and how we can deliver it.
          </p>
          <Button href="/contact" size="lg" withArrow className="self-start">
            Enquire now
          </Button>
        </div>
      </div>

      {/* Investor / partner — ink + blueprint, ghost action */}
      <div className="relative flex min-h-[440px] flex-col justify-center overflow-hidden border-t border-steel-dark bg-ink-raised px-6 py-20 text-paper-primary sm:px-10 md:min-h-[500px] md:border-l md:border-t-0 md:py-28">
        <BlueprintTexture variant="dark" className="opacity-40" />
        <div className="relative z-10 mx-auto flex w-full max-w-md flex-col gap-5">
          <span className="label text-paper-secondary">For investors &amp; partners</span>
          <h2 className="font-display text-h1 font-semibold leading-tight text-paper-primary">
            Partner with our momentum.
          </h2>
          <p className="text-body-l text-paper-secondary">
            Institutions, OEMs, and technology partners — explore where
            RenovaTerra is headed and how to join.
          </p>
          <Button
            href="/contact"
            variant="secondary"
            size="lg"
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
