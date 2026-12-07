"use client";

import { useActionState } from "react";
import { createBookingAction, type FormResult } from "@/app/actions/forms";

const initial: FormResult = { ok: false, message: "" };
const serviceNames = ["Portrait & personal branding", "Wedding stories", "Fashion & editorial", "Travel & lifestyle", "Events & gatherings"];

export default function BookingForm({ initialService = "" }: { initialService?: string }) {
  const [result, action, pending] = useActionState(createBookingAction, initial);
  return <form className="form-card" action={action}>
    <div className="form-heading"><p className="eyebrow">LET’S PLAN YOUR SESSION</p><h3>Tell us what you’re dreaming of.</h3></div>
    <div className="form-grid">
      <label>Your name<input name="name" autoComplete="name" minLength={2} maxLength={100} placeholder="Full name" required /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" required /></label>
      <label>Photography service<select name="service" defaultValue={initialService} required><option value="">Choose a service</option>{serviceNames.map(name => <option key={name}>{name}</option>)}</select></label>
      <label>Preferred date<input name="date" type="date" min={new Date().toISOString().slice(0, 10)} required /></label>
    </div>
    <label>A little about your idea<textarea name="details" rows={4} maxLength={2000} placeholder="Location, mood, number of people, or anything you’d like us to know…" /></label>
    {result.message && <p className={result.ok ? "form-hint" : "field-error"} role="status">{result.message}</p>}
    <button className="button button-dark form-submit" type="submit" disabled={pending}>{pending ? "Saving request…" : "Request a session"} <span>↗</span></button>
  </form>;
}
