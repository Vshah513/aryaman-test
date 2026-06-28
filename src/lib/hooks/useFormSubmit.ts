"use client";

import { useState } from "react";

export type SubmitStatus = "idle" | "submitting" | "success" | "error";

/**
 * Posts a form's FormData to a Formspree-style endpoint (NEXT_PUBLIC_FORM_ENDPOINT)
 * and tracks status. No backend. If the endpoint is unset, returns a clear error
 * directing the user to the email/WhatsApp fallback. Reused by Career + Contact.
 */
export function useFormSubmit() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  async function submit(form: HTMLFormElement): Promise<boolean> {
    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
    setError(null);

    if (!endpoint) {
      setStatus("error");
      setError("Online submission isn't configured yet — please use the email or WhatsApp option below.");
      return false;
    }

    setStatus("submitting");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      return true;
    } catch {
      setStatus("error");
      setError("Something went wrong submitting the form. Please try again, or use email/WhatsApp below.");
      return false;
    }
  }

  function reset() {
    setStatus("idle");
    setError(null);
  }

  return { status, error, submit, reset };
}
