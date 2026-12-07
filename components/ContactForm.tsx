"use client";

import { useActionState } from "react";
import { createContactAction, type FormResult } from "@/app/actions/forms";

const initial: FormResult = { ok: false, message: "" };
export default function ContactForm() {
  const [result, action, pending] = useActionState(createContactAction, initial);
  return <form className="contact-form" action={action}>
    <div className="form-heading"><p className="eyebrow">LET’S MAKE SOMETHING LAST</p><h3>Tell us about it.</h3></div>
    <label htmlFor="contact-name">Your name<input id="contact-name" name="name" autoComplete="name" minLength={2} maxLength={100} placeholder="Your full name" required /></label>
    <label htmlFor="contact-email">Email address<input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" required /></label>
    <label htmlFor="contact-message">Your message<textarea id="contact-message" name="message" rows={5} minLength={10} maxLength={4000} placeholder="Tell us a little about what you have in mind…" required /></label>
    <p className="form-hint">Sign in with a client account to save your message securely.</p>
    {result.message && <p className={result.ok ? "form-hint" : "field-error"} role="status">{result.message}</p>}
    <button className="button button-dark" type="submit" disabled={pending}>{pending ? "Saving…" : "Send a message"} <span>↗</span></button>
  </form>;
}
