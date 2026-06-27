import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

type BaseProps = {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  className?: string;
  children: ReactNode;
};

type Props = BaseProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof BaseProps> & {
    href?: string;
    target?: string;
    rel?: string;
  };

const base =
  "group inline-flex items-center justify-center gap-2 rounded-sm font-sans font-semibold " +
  "transition-[background-color,border-color,color,transform,box-shadow] duration-200 " +
  "ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "focus-visible:outline-red disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  // red-deep (#C42A22) fill = 5.66:1 with white → AA pass. Hover lifts, no
  // color-brighten, to keep contrast safe.
  primary:
    "bg-red-deep text-white hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-10px_rgba(196,42,34,0.55)]",
  secondary:
    "border border-steel-strong text-ink-primary hover:border-ink hover:bg-ink hover:text-paper-primary",
  ghost: "text-ink-primary hover:text-red-deep",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[0.875rem]",
  md: "h-11 px-5 text-[0.95rem]",
  lg: "h-[3.25rem] px-7 text-base",
};

function ArrowIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
    >
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  withArrow = false,
  href,
  className,
  children,
  ...rest
}: Props) {
  const classes = cn(base, variants[variant], sizes[size], className);
  const content = (
    <>
      {children}
      {withArrow && <ArrowIcon />}
    </>
  );

  if (href !== undefined) {
    const anchorRest = rest as ComponentPropsWithoutRef<"a">;
    if (href.startsWith("/")) {
      return (
        <Link href={href} className={classes} {...anchorRest}>
          {content}
        </Link>
      );
    }
    return (
      <a href={href} className={classes} {...anchorRest}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  );
}
