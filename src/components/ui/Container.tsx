import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

/** Centered max-width wrapper. Gutters: 20px mobile → 32–48px desktop. */
export function Container({ className, ...rest }: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12", className)}
      {...rest}
    />
  );
}
