"use client";

import type { ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

type Props = {
  /** One copy of the row content; duplicated internally for a seamless loop. */
  children: ReactNode;
  /** Seconds for one full loop (lower = faster). */
  speed?: number;
  /** Gap between items, in px — applied inside each copy and at the seam. */
  gap?: number;
  className?: string;
};

/** Infinite, seamless marquee. Two identical copies (each with a trailing gap)
 *  translate by exactly one copy width (-50%), so spacing stays uniform across
 *  the seam. Pauses on hover. Under prefers-reduced-motion it collapses to a
 *  single static, wrapping row — no motion, all content reachable. */
export function Marquee({ children, speed = 40, gap = 0, className }: Props) {
  const reduced = usePrefersReducedMotion();

  if (reduced) {
    return (
      <div
        className={cn("flex flex-wrap items-center justify-center", className)}
        style={{ gap: `${gap}px` }}
      >
        {children}
      </div>
    );
  }

  const copyStyle = { gap: `${gap}px`, paddingRight: `${gap}px` };

  return (
    <div className={cn("group/marquee relative overflow-hidden", className)}>
      <div
        className="flex w-max [animation:rt-marquee_linear_infinite] group-hover/marquee:[animation-play-state:paused]"
        style={{ animationDuration: `${speed}s` }}
      >
        <div className="flex shrink-0 items-center" style={copyStyle}>
          {children}
        </div>
        <div className="flex shrink-0 items-center" style={copyStyle} aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
