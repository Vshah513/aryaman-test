"use client";

import { useInView } from "@/lib/hooks/useInView";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

type Props = {
  /** Each entry renders on its own masked line. */
  lines: string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** Per-line stagger (ms). */
  delayStep?: number;
};

/** Line-mask headline reveal: each line rises from behind a clip, staggered.
 *  Renders shown immediately under prefers-reduced-motion (no transform, no
 *  flash) — mirrors the Reveal primitive's contract. */
export function RevealText({ lines, as: Tag = "h1", className, delayStep = 90 }: Props) {
  const { ref, inView } = useInView<HTMLHeadingElement>();
  const reduced = usePrefersReducedMotion();
  const shown = reduced || inView;

  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => (
        // overflow-hidden clips the line; small bottom pad keeps descenders.
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <span
            style={{ transitionDelay: shown && !reduced ? `${i * delayStep}ms` : "0ms" }}
            className={cn(
              "block transition-[transform,opacity] duration-[760ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
              shown ? "translate-y-0 opacity-100" : "translate-y-full opacity-0",
            )}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
