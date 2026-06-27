"use client";

import { Select as RadixSelect } from "radix-ui";
import { cn } from "@/lib/utils";
import { Field } from "./Field";

export type SelectOption = { value: string; label: string };

type Props = {
  label?: string;
  hint?: string;
  error?: string;
  placeholder?: string;
  options: SelectOption[];
  name?: string;
  id?: string;
  required?: boolean;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
};

function ChevronIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 9l6 6 6-6" strokeLinecap="square" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12l5 5L20 6" strokeLinecap="square" />
    </svg>
  );
}

/** Accessible select built on Radix primitives, styled to the design system. */
export function Select({
  label,
  hint,
  error,
  placeholder = "Select…",
  options,
  name,
  id,
  required,
  value,
  defaultValue,
  onValueChange,
  className,
}: Props) {
  return (
    <Field label={label} htmlFor={id} hint={hint} error={error} required={required}>
      <RadixSelect.Root
        name={name}
        required={required}
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
      >
        <RadixSelect.Trigger
          id={id}
          aria-invalid={error ? true : undefined}
          className={cn(
            "inline-flex h-12 w-full items-center justify-between gap-2 rounded-sm border bg-white px-4 text-body text-ink-primary outline-none transition-[border-color,box-shadow] duration-150 focus:ring-2 focus:ring-red/25 data-[placeholder]:text-ink-muted",
            error ? "border-red-deep" : "border-steel-strong focus:border-ink",
            className,
          )}
        >
          <RadixSelect.Value placeholder={placeholder} />
          <RadixSelect.Icon className="text-ink-secondary">
            <ChevronIcon />
          </RadixSelect.Icon>
        </RadixSelect.Trigger>

        <RadixSelect.Portal>
          <RadixSelect.Content
            position="popper"
            sideOffset={6}
            className="z-50 overflow-hidden rounded-sm border border-steel-strong bg-white shadow-[0_18px_44px_-20px_rgba(20,25,37,0.3)]"
          >
            <RadixSelect.Viewport className="p-1">
              {options.map((opt) => (
                <RadixSelect.Item
                  key={opt.value}
                  value={opt.value}
                  className="relative flex h-10 cursor-pointer select-none items-center rounded-sm pl-4 pr-9 text-body text-ink-primary outline-none data-[highlighted]:bg-paper data-[state=checked]:font-medium"
                >
                  <RadixSelect.ItemText>{opt.label}</RadixSelect.ItemText>
                  <RadixSelect.ItemIndicator className="absolute right-3 text-red-deep">
                    <CheckIcon />
                  </RadixSelect.ItemIndicator>
                </RadixSelect.Item>
              ))}
            </RadixSelect.Viewport>
          </RadixSelect.Content>
        </RadixSelect.Portal>
      </RadixSelect.Root>
    </Field>
  );
}
