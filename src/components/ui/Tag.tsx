import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

/** Small mono pill with a hairline border. */
export function Tag({ className, children, ...rest }: ComponentPropsWithoutRef<"span">) {
  return (
    <span
      className={cn(
        "label inline-flex items-center rounded-sm border border-steel px-2.5 py-1 text-ink-secondary",
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
