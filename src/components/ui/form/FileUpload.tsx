"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Field } from "./Field";

type Props = {
  label?: string;
  hint?: string;
  error?: string;
  name?: string;
  id?: string;
  accept?: string;
  required?: boolean;
  className?: string;
};

function UploadIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 16V4M7 9l5-5 5 5M5 20h14" strokeLinecap="square" />
    </svg>
  );
}

/** Styled file picker wrapping a native input. Shows the selected filename. */
export function FileUpload({ label, hint, error, name, id, accept, required, className }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  return (
    <Field label={label} htmlFor={id} hint={hint} error={error} required={required}>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className={cn(
          "flex h-12 w-full items-center justify-between gap-3 rounded-sm border border-dashed bg-white px-4 text-left text-body outline-none transition-[border-color,box-shadow] duration-150 focus-visible:ring-2 focus-visible:ring-red/25",
          error ? "border-red-deep" : "border-steel-strong hover:border-ink focus-visible:border-ink",
          className,
        )}
      >
        <span className={cn("truncate", fileName ? "text-ink-primary" : "text-ink-muted")}>
          {fileName ?? "Upload your resume (PDF, DOC)"}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 text-[0.8125rem] font-medium text-ink-secondary">
          <UploadIcon />
          Browse
        </span>
      </button>
      <input
        ref={inputRef}
        id={id}
        name={name}
        type="file"
        accept={accept}
        required={required}
        className="sr-only"
        onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
      />
    </Field>
  );
}
