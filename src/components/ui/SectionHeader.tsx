import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  /** Mono index marker, e.g. "01". */
  index?: string;
  /** Uppercase mono label, e.g. "OUR SERVICES". */
  label: string;
  title?: ReactNode;
  as?: "h2" | "h3";
  tone?: "ink" | "paper";
  className?: string;
  children?: ReactNode;
};

/** Red dot + mono uppercase label (optionally indexed) + heading. */
export function SectionHeader({
  index,
  label,
  title,
  as: Heading = "h2",
  tone = "ink",
  className,
  children,
}: Props) {
  const onPaper = tone === "ink";
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <span
        className={cn(
          "label inline-flex items-center gap-2",
          onPaper ? "text-ink-secondary" : "text-paper-secondary",
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-red" aria-hidden />
        {index && (
          <span className={onPaper ? "text-ink-muted" : "text-paper-secondary"}>
            {index} /
          </span>
        )}
        {label}
      </span>
      {title && (
        <Heading
          className={cn(
            "max-w-2xl font-display font-semibold",
            Heading === "h2" ? "text-h2" : "text-h3",
            onPaper ? "text-ink-primary" : "text-paper-primary",
          )}
        >
          {title}
        </Heading>
      )}
      {children}
    </div>
  );
}
