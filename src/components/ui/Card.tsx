import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type CardProps = ComponentPropsWithoutRef<"div"> & {
  /** Adds a hover lift — use for clickable cards. */
  interactive?: boolean;
};

/** Paper surface, 1px hairline border, square-ish radius, optional hover lift. */
export function Card({ className, interactive = false, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-md border border-steel bg-white",
        interactive &&
          "transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-steel-strong hover:shadow-[0_18px_44px_-26px_rgba(20,25,37,0.4)]",
        className,
      )}
      {...rest}
    />
  );
}
