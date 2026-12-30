"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";

type FormStatus = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("Message could not be saved");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={submitMessage}>
      <div className="form-heading"><span>WRITE A NOTE</span><ArrowUpRight size={17} aria-hidden="true" /></div>
      <label><span>Your name</span><input name="name" autoComplete="name" maxLength={100} required placeholder="How should I address you?" /></label>
      <label><span>Email address</span><input name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@company.com" /></label>
      <label><span>Topic <small>OPTIONAL</small></span><input name="subject" maxLength={160} placeholder="What are you thinking about?" /></label>
      <label><span>Your message</span><textarea name="message" minLength={10} maxLength={5000} required rows={4} placeholder="A little context goes a long way..." /></label>
      <label className="form-trap" aria-hidden="true"><span>Leave this field empty</span><input name="website" tabIndex={-1} autoComplete="off" /></label>
      <div className="form-submit-row">
        <button className="button button-primary" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending..." : status === "sent" ? "Message sent" : "Send message"}<Send size={15} aria-hidden="true" /></button>
        <p className={`form-status status-${status}`} role="status" aria-live="polite">{status === "sent" ? "Thanks. I’ll be in touch." : status === "error" ? "Couldn’t send just now. Email me directly instead." : "Your note goes straight to my inbox queue."}</p>
      </div>
    </form>
  );
}