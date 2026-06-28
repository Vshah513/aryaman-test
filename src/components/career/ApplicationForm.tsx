"use client";

import type { FormEvent } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/form/Input";
import { Select } from "@/components/ui/form/Select";
import { FileUpload } from "@/components/ui/form/FileUpload";
import { useFormSubmit } from "@/lib/hooks/useFormSubmit";
import { roleOptions } from "@/lib/content/career";
import { site } from "@/lib/site";

const accessKey = process.env.NEXT_PUBLIC_FORM_ACCESS_KEY;

const whatsappApply = `${site.whatsappHref}?text=${encodeURIComponent(
  "Hi RenovaTerra, I'd like to apply for a role. My name is ",
)}`;
const emailApply = `${site.emailHref}?subject=${encodeURIComponent(
  "Career application — RenovaTerra",
)}&body=${encodeURIComponent("Name:\nRole:\nExperience (years):\n\n(Please attach your resume.)")}`;

function CheckIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12l5 5L20 6" strokeLinecap="square" />
    </svg>
  );
}

export function ApplicationForm() {
  const { status, error, submit, reset } = useFormSubmit();

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    await submit(e.currentTarget);
  }

  return (
    <section id="apply" className="section-y scroll-mt-24 bg-paper">
      <Container className="flex flex-col gap-10">
        <SectionHeader index="03" label="Apply" title="Join the RenovaTerra team." />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Form / success */}
          <div className="lg:col-span-7">
            {status === "success" ? (
              <div className="flex flex-col items-start gap-4 rounded-md border border-steel bg-white p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red/10 text-red-deep">
                  <CheckIcon />
                </span>
                <h3 className="font-display text-h2 font-semibold text-ink-primary">Application received.</h3>
                <p className="text-body text-ink-secondary">
                  Thanks for your interest in RenovaTerra. We&apos;ll be in touch if there&apos;s a fit.
                </p>
                <Button onClick={reset} variant="ghost" withArrow className="px-0">
                  Submit another
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-5">
                <input type="hidden" name="formType" value="career-application" />
                <input type="hidden" name="_subject" value="New career application — RenovaTerra" />
                {accessKey && <input type="hidden" name="access_key" value={accessKey} />}

                <div className="grid gap-5 sm:grid-cols-2">
                  <Input id="name" name="name" label="Full name" required placeholder="Your name" autoComplete="name" />
                  <Input id="email" name="email" type="email" label="Email" required placeholder="you@email.com" autoComplete="email" />
                  <Input id="phone" name="phone" type="tel" label="Phone" placeholder="+91 …" autoComplete="tel" />
                  <Input id="location" name="location" label="Location preference" placeholder="e.g. Kolkata / open to relocate" />
                  <Select id="role" name="role" label="Applying for role" placeholder="Select a role" options={roleOptions} required />
                  <Input id="experience" name="experience" type="number" min={0} label="Experience (years)" placeholder="e.g. 3" />
                </div>

                <FileUpload id="resume" name="resume" label="Resume" accept=".pdf,.doc,.docx" />

                {error && (
                  <p role="alert" className="rounded-sm border border-red-deep/40 bg-red/5 px-4 py-3 text-[0.9rem] text-red-deep">
                    {error}
                  </p>
                )}

                <Button type="submit" withArrow disabled={status === "submitting"} className="self-start">
                  {status === "submitting" ? "Submitting…" : "Send application"}
                </Button>

                <p className="text-[0.8rem] text-ink-muted">
                  By applying you agree to be contacted about opportunities at RenovaTerra.
                </p>
              </form>
            )}
          </div>

          {/* Quick-apply aside */}
          <aside className="lg:col-span-5">
            <Card className="flex flex-col gap-4 p-6">
              <h3 className="font-display text-h3 font-medium text-ink-primary">Prefer a quick apply?</h3>
              <p className="text-body text-ink-secondary">
                Reach us directly and attach your resume — we read every message.
              </p>
              <div className="flex flex-col gap-3">
                <Button href={whatsappApply} variant="secondary" className="justify-start">
                  WhatsApp us
                </Button>
                <Button href={emailApply} variant="secondary" className="justify-start">
                  Email your resume
                </Button>
                <a href={site.phoneHref} className="text-body text-ink-secondary transition-colors hover:text-red-deep">
                  {site.phone}
                </a>
              </div>
            </Card>
          </aside>
        </div>
      </Container>
    </section>
  );
}
