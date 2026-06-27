import { cn } from "@/lib/utils";

type Props = {
  tone?: "ink" | "paper";
  className?: string;
};

/**
 * Flat wordmark for header/footer. PLACEHOLDER mark — swap the SVG glyph for
 * the real RenovaTerra logo asset when supplied. Name always renders as the
 * single word "RenovaTerra".
 */
export function Logo({ tone = "ink", className }: Props) {
  const color = tone === "paper" ? "text-paper-primary" : "text-ink-primary";
  return (
    <span className={cn("inline-flex items-center gap-2.5", color, className)}>
      <svg
        aria-hidden
        viewBox="0 0 32 32"
        className="h-7 w-7 shrink-0"
        fill="none"
      >
        <rect x="1" y="1" width="30" height="30" rx="4" className="stroke-current" strokeWidth="1.5" />
        <path d="M9 23V9h7a4 4 0 0 1 0 8H12" className="stroke-current" strokeWidth="2" strokeLinecap="square" />
        <path d="M15 17l6 6" stroke="#E5342A" strokeWidth="2" strokeLinecap="square" />
      </svg>
      <span className="font-display text-[1.15rem] font-bold tracking-tight">
        Renova<span className="text-red">Terra</span>
      </span>
      <span className="sr-only">RenovaTerra Engineers</span>
    </span>
  );
}
