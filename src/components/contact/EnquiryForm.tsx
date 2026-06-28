"use client";

import type { FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/form/Input";
import { Textarea } from "@/components/ui/form/Textarea";
import { Select } from "@/components/ui/form/Select";
import { useFormSubmit } from "@/lib/hooks/useFormSubmit";
import { inquiryTypes } from "@/lib/content/contact";

const accessKey = process.env.NEXT_PUBLIC_FORM_ACCESS_KEY;

function CheckIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12l5 5L20 6" strokeLinecap="square" />
    </svg>
  );
}

export function EnquiryForm() {
  const { status, error, submit, reset } = useFormSubmit();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await submit(e.currentTarget);
  }

  if (status === "success") {
    return (
      <div className="flex h-full flex-col items-start justify-center gap-4 rounded-md border border-steel bg-white p-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red/10 text-red-deep">
          <CheckIcon />
        </span>
        <h3 className="font-display text-h2 font-semibold text-ink-primary">Message sent.</h3>
        <p className="text-body text-ink-secondary">
          Thanks for reaching out to RenovaTerra — we&apos;ll get back to you shortly.
        </p>
        <Button onClick={reset} variant="ghost" withArrow className="px-0">
          Send another
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5 rounded-md border border-steel bg-white p-6 md:p-8">
      <input type="hidden" name="formType" value="contact-enquiry" />
      <input type="hidden" name="_subject" value="New enquiry — RenovaTerra" />
      {accessKey && <input type="hidden" name="access_key" value={accessKey} />}

      <div className="grid gap-5 sm:grid-cols-2">
        <Input id="name" name="name" label="Full name" required placeholder="Your name" autoComplete="name" />
        <Input id="email" name="email" type="email" label="Email" required placeholder="you@email.com" autoComplete="email" />
      </div>
      <Select id="inquiryType" name="inquiryType" label="Inquiry type" placeholder="What's this about?" options={inquiryTypes} required />
      <Textarea id="message" name="message" label="Message" required placeholder="How can we help?" rows={5} />

      {error && (
        <p role="alert" className="rounded-sm border border-red-deep/40 bg-red/5 px-4 py-3 text-[0.9rem] text-red-deep">
          {error}
        </p>
      )}

      <Button type="submit" withArrow disabled={status === "submitting"} className="self-start">
        {status === "submitting" ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
