"use client";

import type { ReactNode } from "react";
import { useInView } from "@/lib/hooks/useInView";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  /** Stagger offset in ms. */
  delay?: number;
};

/** Fade-and-rise on scroll into view. Renders visible immediately for
 *  reduced-motion users (no transform, no flash). */
export function Reveal({ children, className, delay = 0 }: Props) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const reduced = usePrefersReducedMotion();
  const shown = reduced || inView;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: shown && !reduced ? `${delay}ms` : "0ms" }}
      className={cn(
        "transition-[opacity,transform] duration-[640ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
        shown ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
        className,
      )}
    >
      {children}
    </div>
  );
}
