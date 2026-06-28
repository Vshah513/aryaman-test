"use client";

import { useInView } from "@/lib/hooks/useInView";
import { useCountUp } from "@/lib/hooks/useCountUp";
import { cn } from "@/lib/utils";

type Props = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  tone?: "ink" | "paper";
  /** "lg" renders the figure at display scale, for instrument-gauge readouts. */
  size?: "md" | "lg";
  className?: string;
};

/** Count-up metric. Animates when scrolled into view; snaps to final value
 *  immediately under prefers-reduced-motion (handled inside useCountUp). */
export function Stat({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  label,
  tone = "ink",
  size = "md",
  className,
}: Props) {
  const { ref, inView } = useInView<HTMLDivElement>({ once: true });
  const current = useCountUp(value, { start: inView });
  const display = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();
  const onPaper = tone === "ink";

  return (
    <div ref={ref} className={cn("flex flex-col gap-2", className)}>
      <span
        className={cn(
          "font-display font-semibold leading-none tabular-nums",
          size === "lg" ? "text-display" : "text-h1",
          onPaper ? "text-ink-primary" : "text-paper-primary",
        )}
      >
        {prefix}
        {display}
        <span className="text-red">{suffix}</span>
      </span>
      <span className={cn("label", onPaper ? "text-ink-secondary" : "text-paper-secondary")}>
        {label}
      </span>
    </div>
  );
}
