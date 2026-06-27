import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";
import { Field, controlClasses } from "./Field";

type Props = ComponentPropsWithoutRef<"input"> & {
  label?: string;
  hint?: string;
  error?: string;
};

/** Text input with big touch target (h-12) and clear focus/error states. */
export function Input({ label, hint, error, required, className, id, ...rest }: Props) {
  return (
    <Field label={label} htmlFor={id} hint={hint} error={error} required={required}>
      <input
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        className={cn(
          controlClasses,
          "h-12",
          error ? "border-red-deep" : "border-steel-strong focus:border-ink",
          className,
        )}
        {...rest}
      />
    </Field>
  );
}
