"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "./icons";

// No backend: opens the visitor's mail app with the message pre-filled.
export function ContactForm({ email }: { email: string }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const from = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${from})`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const field =
    "w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-ink placeholder:text-muted/60 outline-none transition focus:border-accent/60 focus:ring-4 focus:ring-accent/10";

  return (
    <form onSubmit={onSubmit} className="card space-y-4 p-6 sm:p-8">
      <h3 className="text-lg font-semibold">Send a message</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted">Name</span>
          <input name="name" required placeholder="Your name" className={field} />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block text-muted">Email</span>
          <input name="email" type="email" required placeholder="your.email@example.com" className={field} />
        </label>
      </div>
      <label className="block text-sm">
        <span className="mb-1.5 block text-muted">Message</span>
        <textarea name="message" required rows={5} placeholder="Your message..." className={`${field} resize-none`} />
      </label>
      <button
        type="submit"
        className="btn-shimmer group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-2 px-5 py-3 font-medium text-bg shadow-lg shadow-accent/20 transition hover:shadow-accent/40"
      >
        <Icon.send width={18} height={18} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" /> Send Message
      </button>
      {sent && <p className="text-center text-sm text-muted">Your email app should open with the message ready to send.</p>}
    </form>
  );
}
