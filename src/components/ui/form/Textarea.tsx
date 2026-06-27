import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";
import { Field, controlClasses } from "./Field";

type Props = ComponentPropsWithoutRef<"textarea"> & {
  label?: string;
  hint?: string;
  error?: string;
};

export function Textarea({ label, hint, error, required, className, id, rows = 5, ...rest }: Props) {
  return (
    <Field label={label} htmlFor={id} hint={hint} error={error} required={required}>
      <textarea
        id={id}
        rows={rows}
        required={required}
        aria-invalid={error ? true : undefined}
        className={cn(
          controlClasses,
          "min-h-[7rem] resize-y py-3 leading-relaxed",
          error ? "border-red-deep" : "border-steel-strong focus:border-ink",
          className,
        )}
        {...rest}
      />
    </Field>
  );
}
