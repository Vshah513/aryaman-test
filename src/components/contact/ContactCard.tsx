import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";

function PinIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M12 21s7-5.5 7-11a7 7 0 0 0-14 0c0 5.5 7 11 7 11z" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
function OfficeIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M4 21V5l8-2v18M12 21V9l6 2v10M4 21h16M8 8h0M8 12h0M8 16h0M15 14h0M15 18h0" strokeLinecap="round" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" strokeLinejoin="round" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75">
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="M3.5 6.5L12 13l8.5-6.5" />
    </svg>
  );
}

function Row({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="mt-0.5 shrink-0 text-red" aria-hidden>
        {icon}
      </span>
      <div className="flex flex-col gap-0.5">
        <span className="label text-paper-secondary">{title}</span>
        <span className="text-body text-paper-primary/90">{children}</span>
      </div>
    </li>
  );
}

/** Ink contact panel: address, project offices, click-to-call, email, WhatsApp. */
export function ContactCard() {
  return (
    <div className="flex h-full flex-col gap-6 rounded-md bg-ink p-8 text-paper-primary">
      <div className="flex flex-col gap-1">
        <span className="label text-red">Reach us</span>
        <h3 className="font-display text-h3 font-medium text-paper-primary">Get in touch directly.</h3>
      </div>

      <ul className="flex flex-col gap-5">
        <Row icon={<PinIcon />} title="Head Office">
          <span className="leading-relaxed">{site.headOffice}</span>
        </Row>
        <Row icon={<OfficeIcon />} title="Project Offices">
          {site.projectOffices.join(" · ")}
        </Row>
        <Row icon={<PhoneIcon />} title="Call us">
          <a href={site.phoneHref} className="transition-colors hover:text-red">
            {site.phone}
          </a>
        </Row>
        <Row icon={<MailIcon />} title="Email us">
          <a href={site.emailHref} className="transition-colors hover:text-red">
            {site.email}
          </a>
        </Row>
      </ul>

      <Button
        href={site.whatsappHref}
        variant="secondary"
        withArrow
        className="mt-auto self-start border-steel-dark text-paper-primary hover:bg-paper hover:text-ink"
      >
        WhatsApp us
      </Button>
    </div>
  );
}
