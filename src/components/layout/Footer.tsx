import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { site, quickLinks, services, legalLinks } from "@/lib/site";

function LinkedInIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3V9zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C21.4 8.65 22 11 22 14v7h-4v-6.2c0-1.48-.03-3.38-2.06-3.38-2.06 0-2.38 1.6-2.38 3.27V21h-4V9z" />
    </svg>
  );
}

function FooterColumn({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div className="flex flex-col gap-3.5">
      <h3 className="label text-paper-secondary">{title}</h3>
      <ul className="flex flex-col gap-2.5">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-[0.95rem] text-paper-primary/80 transition-colors hover:text-red">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Company nav (Home lives in the header logo). */
const companyLinks = quickLinks.slice(1);

export function Footer() {
  return (
    <footer className="relative bg-ink text-paper-primary">
      {/* Monumental tagline signature + primary CTA */}
      <Container className="flex flex-col gap-8 border-b border-steel-dark py-16 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-5">
          <Logo tone="paper" />
          <h2 className="max-w-2xl font-display text-h2 font-semibold leading-tight text-paper-primary">
            {site.tagline}
          </h2>
        </div>
        <Button href="/contact" size="lg" withArrow className="self-start lg:self-auto">
          Enquire now
        </Button>
      </Container>

      {/* Ranked link matrix + single contact block */}
      <Container className="grid grid-cols-1 gap-10 border-b border-steel-dark py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-3">
          <FooterColumn title="Company" items={companyLinks} />
        </div>
        <div className="lg:col-span-3">
          <FooterColumn title="EPC Services" items={services.slice(0, 6)} />
        </div>

        <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-6">
          <h3 className="label text-paper-secondary">Contact</h3>
          <address className="flex flex-col gap-3 not-italic text-[0.95rem] text-paper-primary/80">
            <span className="max-w-md leading-relaxed">{site.headOffice}</span>
            <span>
              <span className="text-paper-secondary">Project offices: </span>
              {site.projectOffices.join(" · ")}
            </span>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
              <a href={site.phoneHref} className="transition-colors hover:text-red">
                {site.phone}
              </a>
              <a href={site.emailHref} className="transition-colors hover:text-red">
                {site.email}
              </a>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-red"
              >
                WhatsApp
              </a>
            </div>
          </address>
        </div>
      </Container>

      {/* Registrations + LinkedIn */}
      <Container className="flex flex-col gap-4 border-b border-steel-dark py-5 sm:flex-row sm:items-center sm:justify-between">
        <ul className="-mx-4 flex flex-wrap items-center">
          {site.registrations.map((reg, i) => (
            <li
              key={reg}
              className={`flex items-center gap-2.5 px-4 py-1 ${i > 0 ? "border-l border-steel-dark" : ""}`}
            >
              <span className="h-3 w-px shrink-0 bg-red" aria-hidden />
              <span className="label text-paper-primary/90">{reg}</span>
            </li>
          ))}
        </ul>
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="RenovaTerra on LinkedIn"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-steel-dark text-paper-primary transition-colors hover:border-red hover:text-red"
        >
          <LinkedInIcon />
        </a>
      </Container>

      {/* Quiet legal baseline */}
      <Container className="flex flex-col gap-3 py-5 pb-24 sm:flex-row sm:items-center sm:justify-between lg:pb-5">
        <p className="text-[0.85rem] text-paper-secondary">
          © {site.copyrightYear ?? 2025} {site.legalName}. All Rights Reserved.
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {legalLinks.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-[0.85rem] text-paper-secondary transition-colors hover:text-red">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
