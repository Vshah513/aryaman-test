"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useScrolled } from "@/lib/hooks/useScrolled";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { MobileNav } from "./MobileNav";
import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Sticky header. Transparent over the hero at the top of every page, turning
 * solid + shrinking on scroll. (Every page opens with a dark hero band per the
 * page briefs, so light text reads correctly while transparent.)
 */
export function Header() {
  const scrolled = useScrolled(24);
  const pathname = usePathname();
  const tone: "ink" | "paper" = scrolled ? "ink" : "paper";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        scrolled
          ? "border-steel bg-paper/95 backdrop-blur-sm"
          : "border-transparent bg-transparent",
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-[1440px] items-center justify-between px-5 transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-8 lg:px-12",
          scrolled ? "h-16" : "h-20",
        )}
      >
        <Link href="/" aria-label="RenovaTerra — home">
          <Logo tone={tone} />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative text-[0.95rem] font-medium transition-colors",
                  tone === "paper"
                    ? "text-paper-primary/90 hover:text-paper-primary"
                    : "text-ink-secondary hover:text-ink-primary",
                  active && "text-red",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button href="/contact" size="sm" withArrow className="hidden sm:inline-flex">
            Enquire Now
          </Button>
          <MobileNav tone={tone} />
        </div>
      </div>
    </header>
  );
}
