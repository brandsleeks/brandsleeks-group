"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  CONTACT_FIELD_LIMITS,
  type ContactFieldErrors,
} from "@/lib/contact-validation";

const inputClasses =
  "w-full rounded-sm border border-border-strong bg-background px-4 py-4 text-body text-foreground transition-colors duration-(--duration-fast) placeholder:text-muted-foreground hover:border-muted-foreground focus-visible:border-gold focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-0 focus-visible:outline-gold";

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
      <div role="status" aria-live="polite">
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
          className="flex flex-col gap-6"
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

          <div className="grid gap-6 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className={labelClasses}>Name <span className="text-muted-foreground">*</span></label>
              <input id="name" name="name" type="text" autoComplete="name" required minLength={CONTACT_FIELD_LIMITS.name.min} maxLength={CONTACT_FIELD_LIMITS.name.max} aria-invalid={fieldErrors.name ? "true" : undefined} aria-describedby={fieldErrors.name ? "name-error" : undefined} className={inputClasses} />
              {fieldErrors.name && <p id="name-error" className={errorTextClasses}>{fieldErrors.name}</p>}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className={labelClasses}>Email <span className="text-muted-foreground">*</span></label>
              <input id="email" name="email" type="email" autoComplete="email" required maxLength={CONTACT_FIELD_LIMITS.email.max} aria-invalid={fieldErrors.email ? "true" : undefined} aria-describedby={fieldErrors.email ? "email-error" : undefined} className={inputClasses} />
              {fieldErrors.email && <p id="email-error" className={errorTextClasses}>{fieldErrors.email}</p>}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="organisation" className={labelClasses}>Organisation <span className="font-normal text-muted-foreground">(optional)</span></label>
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
            <label htmlFor="message" className={labelClasses}>Message <span className="text-muted-foreground">*</span></label>
            <textarea
              id="message"
              name="message"
              rows={7}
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
            className="w-full rounded-sm bg-foreground px-8 py-4 text-body-sm font-semibold text-background transition-colors duration-(--duration-fast) ease-(--ease-standard) hover:bg-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit"
          >
            {status === "submitting" ? "Sending…" : "Send enquiry"}
          </button>
        </form>
      )}
    </div>
  );
}
