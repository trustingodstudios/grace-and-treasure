"use client";

import { FormEvent, useRef, useState } from "react";

type MailingListFormProps = { endpoint: string };

export default function MailingListForm({ endpoint }: MailingListFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const submissionStarted = useRef(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (!endpoint) {
      event.preventDefault();
      return;
    }
    submissionStarted.current = true;
    setSubmitting(true);

    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1500);
  }

  function handleResponse() {
    if (!submissionStarted.current) return;

    setSubmitting(false);
    setSubmitted(true);
  }

  return (
    <>
      <iframe className="signup-target" name="mailing-list-target" title="Mailing list response" onLoad={handleResponse} />
      <form
        className="signup-form"
        action={endpoint || undefined}
        method="post"
        target="mailing-list-target"
        onSubmit={handleSubmit}
        hidden={submitted}
      >
        <input type="hidden" name="action" value="subscribe" />
        <input type="hidden" name="source" value="grace-and-treasure-website" />
        <div className="form-field">
          <label htmlFor="first-name">First name</label>
          <input id="first-name" name="first_name" autoComplete="given-name" placeholder="Shelby" />
        </div>
        <div className="form-field form-field-wide">
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" required />
        </div>
        <div className="honeypot" aria-hidden="true">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" tabIndex={-1} autoComplete="off" />
        </div>
        <button className="button primary signup-button" type="submit" disabled={!endpoint || submitting}>
          {!endpoint ? "Opening soon" : submitting ? "Joining…" : "Join the list"}
        </button>
        <p className="form-note">Encouragement, new resources, and shop updates. Unsubscribe anytime.</p>
      </form>
      {submitted ? (
        <div className="signup-success" role="status" aria-live="polite">
          <span aria-hidden="true">✦</span>
          <div>
            <h3>One more little step.</h3>
            <p>Check your inbox and confirm your email to join Shelby’s list.</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
