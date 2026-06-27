import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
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
    <div className="flex flex-col gap-3">
      <h3 className="label text-paper-secondary">{title}</h3>
      <ul className="flex flex-col gap-2.5">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="text-[0.95rem] text-paper-primary/80 transition-colors hover:text-red"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-ink text-paper-primary">
      {/* Registrations row */}
      <div className="border-b border-steel-dark/60">
        <Container className="flex flex-wrap items-center gap-x-8 gap-y-3 py-5">
          <span className="label text-paper-secondary">Recognitions</span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {site.registrations.map((reg) => (
              <span key={reg} className="flex items-center gap-2 text-[0.9rem] text-paper-primary/90">
                <span className="h-1.5 w-1.5 rounded-full bg-red" aria-hidden />
                {reg}
              </span>
            ))}
          </div>
        </Container>
      </div>

      {/* Main columns */}
      <Container className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-4 lg:col-span-4">
          <Logo tone="paper" />
          <p className="max-w-sm text-[0.95rem] leading-relaxed text-paper-secondary">
            {site.blurb}
          </p>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="RenovaTerra on LinkedIn"
            className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-steel-dark text-paper-primary transition-colors hover:border-red hover:text-red"
          >
            <LinkedInIcon />
          </a>
        </div>

        <div className="lg:col-span-2">
          <FooterColumn title="Quick Links" items={quickLinks} />
        </div>
        <div className="lg:col-span-3">
          <FooterColumn title="EPC Services" items={services.slice(0, 6)} />
        </div>

        <div className="flex flex-col gap-3 lg:col-span-3">
          <h3 className="label text-paper-secondary">Contact Us</h3>
          <address className="flex flex-col gap-3 not-italic text-[0.95rem] text-paper-primary/80">
            <span className="leading-relaxed">{site.headOffice}</span>
            <span>
              <span className="text-paper-secondary">Project Offices: </span>
              {site.projectOffices.join(" · ")}
            </span>
            <a href={site.phoneHref} className="transition-colors hover:text-red">
              {site.phone}
            </a>
            <a href={site.emailHref} className="transition-colors hover:text-red">
              {site.email}
            </a>
          </address>
        </div>
      </Container>

      {/* Tagline signature */}
      <Container className="border-t border-steel-dark/60 py-8">
        <p className="font-display text-h3 font-medium text-paper-primary">{site.tagline}</p>
      </Container>

      {/* Legal row — extra bottom padding on mobile to clear the action bar */}
      <div className="border-t border-steel-dark/60">
        <Container className="flex flex-col gap-3 py-5 pb-20 sm:flex-row sm:items-center sm:justify-between lg:pb-5">
          <p className="text-[0.85rem] text-paper-secondary">
            © {site.copyrightYear ?? 2025} {site.legalName}. All Rights Reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-[0.85rem] text-paper-secondary transition-colors hover:text-red"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
