import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { mapEmbedUrl, mapLinkUrl } from "@/lib/content/contact";

/** Lazy-loaded keyless Google Maps embed of the head office + open-in-maps link. */
export function MapEmbed() {
  return (
    <section className="section-y bg-paper pt-0">
      <Container className="flex flex-col gap-6">
        <SectionHeader index="02" label="Find us" title="Head office — New Town, Kolkata." />
        <Reveal className="overflow-hidden rounded-md border border-steel">
          <iframe
            src={mapEmbedUrl}
            title="RenovaTerra head office on Google Maps"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-[360px] w-full border-0 md:h-[460px]"
          />
        </Reveal>
        <a
          href={mapLinkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 text-body font-medium text-red-deep transition-colors hover:underline"
        >
          Open in Google Maps
          <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="square" />
          </svg>
        </a>
      </Container>
    </section>
  );
}
