import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

/** Responsive grid: 4 columns on mobile, 12 columns from md up. */
export function Grid({ className, ...rest }: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn("grid grid-cols-4 gap-5 md:grid-cols-12 md:gap-8", className)}
      {...rest}
    />
  );
}
