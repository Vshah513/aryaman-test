"use client";

import { useState } from "react";
import Link from "next/link";
import { Dialog } from "radix-ui";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/utils";

function HamburgerIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="square" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 5l14 14M19 5L5 19" strokeLinecap="square" />
    </svg>
  );
}

/** Hamburger → full-screen overlay nav (Radix Dialog: focus trap, ESC, scroll lock). */
export function MobileNav({ tone = "ink" }: { tone?: "ink" | "paper" }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          aria-label="Open menu"
          className={cn(
            "inline-flex h-11 w-11 items-center justify-center lg:hidden",
            tone === "paper" ? "text-paper-primary" : "text-ink-primary",
          )}
        >
          <HamburgerIcon />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-ink/50 backdrop-blur-sm data-[state=open]:animate-[rt-fade-in_0.25s_ease] data-[state=closed]:animate-[rt-fade-out_0.2s_ease] lg:hidden" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-[70] flex flex-col bg-ink text-paper-primary data-[state=open]:animate-[rt-panel-in_0.28s_cubic-bezier(0.22,1,0.36,1)] data-[state=closed]:animate-[rt-panel-out_0.2s_ease] lg:hidden"
        >
          <div className="flex items-center justify-between px-5 py-5">
            <Dialog.Title asChild>
              <Link href="/" onClick={() => setOpen(false)}>
                <Logo tone="paper" />
              </Link>
            </Dialog.Title>
            <Dialog.Close
              aria-label="Close menu"
              className="inline-flex h-11 w-11 items-center justify-center text-paper-primary"
            >
              <CloseIcon />
            </Dialog.Close>
          </div>

          <nav className="flex flex-1 flex-col justify-center gap-1 px-5">
            {nav.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="group flex items-baseline gap-3 border-b border-steel-dark/60 py-4 font-display text-h3 font-medium text-paper-primary transition-colors hover:text-red"
              >
                <span className="label text-paper-secondary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3 px-5 pb-8 pt-6">
            <Button href="/contact" size="lg" withArrow className="w-full" onClick={() => setOpen(false)}>
              Enquire Now
            </Button>
            <div className="flex gap-3">
              <a
                href={site.phoneHref}
                className="flex-1 rounded-sm border border-steel-dark py-3 text-center text-[0.9rem] font-medium text-paper-primary"
              >
                Call
              </a>
              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-sm border border-steel-dark py-3 text-center text-[0.9rem] font-medium text-paper-primary"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
