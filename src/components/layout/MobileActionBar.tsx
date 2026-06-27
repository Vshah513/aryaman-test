import Link from "next/link";
import { site } from "@/lib/site";

function ChatIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 5h16v11H8l-4 4V5z" strokeLinecap="square" strokeLinejoin="round" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" strokeLinejoin="round" />
    </svg>
  );
}
function WhatsAppIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20zm4.5-5.6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.4-.5.2-.4v-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.8.8-.9 1.9-.5 3a9 9 0 0 0 3.9 4.1c1.6.8 2.3.9 3.1.7.5-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1l-.3-.4z" />
    </svg>
  );
}

/** Sticky bottom action bar on mobile only: Enquire · Call · WhatsApp. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-steel bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85 lg:hidden">
      <Link
        href="/contact"
        className="flex flex-col items-center justify-center gap-1 py-2.5 text-[0.7rem] font-semibold text-ink-primary"
      >
        <ChatIcon />
        Enquire
      </Link>
      <a
        href={site.phoneHref}
        className="flex flex-col items-center justify-center gap-1 border-x border-steel py-2.5 text-[0.7rem] font-semibold text-ink-primary"
      >
        <PhoneIcon />
        Call
      </a>
      <a
        href={site.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-1 py-2.5 text-[0.7rem] font-semibold text-ink-primary"
      >
        <WhatsAppIcon />
        WhatsApp
      </a>
    </div>
  );
}
