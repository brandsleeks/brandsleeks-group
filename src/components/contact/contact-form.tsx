"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  CONTACT_FIELD_LIMITS,
  type ContactFieldErrors,
} from "@/lib/contact-validation";

const inputClasses =
  "w-full rounded-sm border border-border-strong bg-transparent px-4 py-3 text-body text-foreground placeholder:text-muted-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

const labelClasses = "text-body-sm font-medium text-foreground";

const errorTextClasses = "text-body-sm text-red-400";

const GENERAL_ERROR_FALLBACK =
  "We couldn't send your enquiry. Please try again or email contact@brandsleeks.com.";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [generalError, setGeneralError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const submittingRef = useRef(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submittingRef.current) return;
    submittingRef.current = true;
    setStatus("submitting");
    setFieldErrors({});
    setGeneralError(null);

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          organisation: data.get("organisation"),
          message: data.get("message"),
          website: data.get("website"),
        }),
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
        return;
      }

      const payload = await response.json().catch(() => null);

      if (response.status === 400 && payload?.error === "validation_error") {
        setFieldErrors(payload.fieldErrors ?? {});
        setGeneralError("Please correct the highlighted fields and try again.");
      } else if (response.status === 429) {
        setGeneralError(
          "You're submitting too quickly. Please wait a moment and try again.",
        );
      } else {
        setGeneralError(GENERAL_ERROR_FALLBACK);
      }
      setStatus("error");
    } catch {
      setGeneralError(GENERAL_ERROR_FALLBACK);
      setStatus("error");
    } finally {
      submittingRef.current = false;
    }
  }

  return (
    <div>
      <p className="text-body-sm text-muted-foreground-strong">
        You can also reach us directly at{" "}
        <a href="mailto:contact@brandsleeks.com" className="underline underline-offset-4 hover:text-foreground">
          contact@brandsleeks.com
        </a>
        .
      </p>

      <div role="status" aria-live="polite" className="mt-6">
        {status === "success" && (
          <p className="text-body-lg text-muted-foreground-strong">
            Thank you. Your enquiry has been sent.
          </p>
        )}
        {status === "error" && generalError && (
          <p className={errorTextClasses}>{generalError}</p>
        )}
      </div>

      {status !== "success" && (
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 flex flex-col gap-6"
        >
          {/* Honeypot — left blank by real visitors, invisible to sighted
              users and screen readers alike, filled in by most form-spam
              bots. */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "-9999px",
              width: 1,
              height: 1,
              overflow: "hidden",
            }}
          >
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="name" className={labelClasses}>
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              minLength={CONTACT_FIELD_LIMITS.name.min}
              maxLength={CONTACT_FIELD_LIMITS.name.max}
              aria-invalid={fieldErrors.name ? "true" : undefined}
              aria-describedby={fieldErrors.name ? "name-error" : undefined}
              className={inputClasses}
            />
            {fieldErrors.name && (
              <p id="name-error" className={errorTextClasses}>
                {fieldErrors.name}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className={labelClasses}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={CONTACT_FIELD_LIMITS.email.max}
              aria-invalid={fieldErrors.email ? "true" : undefined}
              aria-describedby={fieldErrors.email ? "email-error" : undefined}
              className={inputClasses}
            />
            {fieldErrors.email && (
              <p id="email-error" className={errorTextClasses}>
                {fieldErrors.email}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="organisation" className={labelClasses}>
              Organisation
            </label>
            <input
              id="organisation"
              name="organisation"
              type="text"
              autoComplete="organization"
              maxLength={CONTACT_FIELD_LIMITS.organisation.max}
              aria-invalid={fieldErrors.organisation ? "true" : undefined}
              aria-describedby={fieldErrors.organisation ? "organisation-error" : undefined}
              className={inputClasses}
            />
            {fieldErrors.organisation && (
              <p id="organisation-error" className={errorTextClasses}>
                {fieldErrors.organisation}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className={labelClasses}>
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              minLength={CONTACT_FIELD_LIMITS.message.min}
              maxLength={CONTACT_FIELD_LIMITS.message.max}
              aria-invalid={fieldErrors.message ? "true" : undefined}
              aria-describedby={fieldErrors.message ? "message-error" : undefined}
              className={inputClasses}
            />
            {fieldErrors.message && (
              <p id="message-error" className={errorTextClasses}>
                {fieldErrors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-fit rounded-sm border border-border-strong px-8 py-3 text-body-sm font-medium text-foreground transition-colors duration-(--duration-fast) ease-(--ease-standard) hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "submitting" ? "Sending…" : "Submit"}
          </button>
        </form>
      )}
    </div>
  );
}
