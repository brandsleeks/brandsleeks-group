"use client";

import { useState, type FormEvent } from "react";

const inputClasses =
  "w-full rounded-sm border border-border-strong bg-transparent px-4 py-3 text-body text-foreground placeholder:text-muted-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

const labelClasses = "text-body-sm font-medium text-foreground";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div>
      <p className="rounded-sm border border-border-strong px-4 py-3 text-body-sm text-muted-foreground-strong">
        This form is not yet connected to an email or messaging system.
        Submission handling still requires configuration — messages sent
        here are not currently received.
      </p>

      {submitted ? (
        <p className="mt-8 text-body-lg text-muted-foreground-strong">
          This message has not been sent. Submission handling for this form
          has not yet been configured.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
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
              className={inputClasses}
            />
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
              className={inputClasses}
            />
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
              className={inputClasses}
            />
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
              className={inputClasses}
            />
          </div>

          <button
            type="submit"
            className="w-fit rounded-sm bg-gold px-8 py-3 text-caption font-medium uppercase tracking-[0.12em] text-background transition-colors duration-(--duration-fast) ease-(--ease-standard) hover:bg-gold-warm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Submit
          </button>
        </form>
      )}
    </div>
  );
}
