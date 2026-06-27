import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  label?: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
};

/** Label + control + hint/error scaffold shared by all form primitives. */
export function Field({ label, htmlFor, hint, error, required, className, children }: Props) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label && (
        <label
          htmlFor={htmlFor}
          className="text-[0.8125rem] font-medium text-ink-secondary"
        >
          {label}
          {required && <span className="ml-0.5 text-red-deep">*</span>}
        </label>
      )}
      {children}
      {error ? (
        <p className="text-[0.8125rem] text-red-deep">{error}</p>
      ) : hint ? (
        <p className="text-[0.8125rem] text-ink-muted">{hint}</p>
      ) : null}
    </div>
  );
}

/** Shared control classes for native inputs/textareas. */
export const controlClasses =
  "w-full rounded-sm border bg-white px-4 text-body text-ink-primary placeholder:text-ink-muted " +
  "outline-none transition-[border-color,box-shadow] duration-150 " +
  "focus:ring-2 focus:ring-red/25 disabled:opacity-60";
