"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CircleCheck, LoaderCircle } from "lucide-react";
import { site, whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "./icons";

type Fields = { name: string; email: string; phone: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "sending" | "sent" | "error";

const empty: Fields = { name: "", email: "", phone: "", subject: "", message: "" };

/**
 * Sends the enquiry straight to the office email through FormSubmit
 * (see contact.formEndpoint in content/site.ts). No server or API key needed.
 */
export function ContactForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [f, setF] = useState<Fields>(empty);
  const [honey, setHoney] = useState(""); // hidden spam trap
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const validate = (): Errors => {
    const e: Errors = {};
    if (!f.name.trim()) e.name = "Please enter your name.";
    if (!f.email.trim()) e.email = "Please enter your email address.";
    else if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Please check your email address.";
    if (!f.phone.trim()) e.phone = "Please enter your phone number.";
    else if (f.phone.replace(/\D/g, "").length < 9) e.phone = "Please check your phone number.";
    if (!f.subject.trim()) e.subject = "Please tell us what it is about.";
    return e;
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (status === "sending") return;
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(`cf-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    if (honey) return; // a bot filled the hidden field
    setStatus("sending");
    try {
      const res = await fetch(site.contact.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `Website enquiry: ${f.subject}`,
          _template: "table",
          _captcha: "false",
          _replyto: f.email,
          Name: f.name,
          Email: f.email,
          Phone: f.phone,
          Subject: f.subject,
          Message: f.message || "(no message)",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      if (!res.ok || String(data.success) === "false") throw new Error("send failed");
      setStatus("sent");
      setF(empty);
    } catch {
      setStatus("error");
    }
  };

  const dark = tone === "dark";
  const label = `block text-sm font-semibold ${dark ? "text-white" : "text-ink"}`;
  const input = `mt-2 block w-full rounded-xl border px-4 py-3.5 text-base outline-none transition focus:border-green focus:ring-2 focus:ring-green/40 ${
    dark ? "border-white/20 bg-white/5 text-white placeholder:text-white/40" : "border-line bg-surface text-ink placeholder:text-muted/70"
  }`;
  const err = `mt-1.5 text-sm font-medium ${dark ? "text-[#ffb4a8]" : "text-[#b42318]"}`;
  const sub = dark ? "text-soft" : "text-muted";

  if (status === "sent") {
    return (
      <div role="status" className={`rounded-2xl border p-8 ${dark ? "border-white/15 bg-white/5" : "border-line bg-paper"}`}>
        <CircleCheck className={`size-10 ${dark ? "text-green" : "text-green-deep"}`} aria-hidden="true" />
        <h3 className={`mt-4 font-serif text-3xl font-medium ${dark ? "text-white" : "text-ink"}`}>Thank you. Your message is sent.</h3>
        <p className={`mt-2 ${sub}`}>
          It has gone straight to {site.contact.email}. We will get back to you as soon as possible. For anything urgent, call{" "}
          <a href={site.contact.phoneLink} className={`font-bold whitespace-nowrap underline ${dark ? "text-white" : "text-ink"}`}>
            {site.contact.phoneDisplay}
          </a>
          .
        </p>
        <button type="button" onClick={() => setStatus("idle")} className={`btn mt-6 ${dark ? "btn-ghost-dark" : "btn-ghost"}`}>
          Send another message
        </button>
      </div>
    );
  }

  const field = (key: keyof Fields, text: string, type = "text", autoComplete?: string) => (
    <div>
      <label htmlFor={`cf-${key}`} className={label}>
        {text}
      </label>
      <input
        id={`cf-${key}`}
        name={key}
        type={type}
        autoComplete={autoComplete}
        value={f[key]}
        onChange={(e) => setF({ ...f, [key]: e.target.value })}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `cf-${key}-err` : undefined}
        className={input}
      />
      {errors[key] && (
        <p id={`cf-${key}-err`} className={err}>
          {errors[key]}
        </p>
      )}
    </div>
  );

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Your Name", "text", "name")}
        {field("email", "Your Email", "email", "email")}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {field("phone", "Your Phone Number", "tel", "tel")}
        {field("subject", "Subject")}
      </div>
      <div>
        <label htmlFor="cf-message" className={label}>
          Your Message <span className={`font-normal ${sub}`}>(optional)</span>
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={4}
          value={f.message}
          onChange={(e) => setF({ ...f, message: e.target.value })}
          className={`${input} resize-y`}
        />
      </div>
      {/* Spam trap: hidden from people, bots fill it in */}
      <input
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        value={honey}
        onChange={(e) => setHoney(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === "sending"} className="btn-pill btn-pill-primary disabled:opacity-70">
          {status === "sending" ? "Sending…" : "Send message"}
          <span className="btn-pill-icon">
            {status === "sending" ? (
              <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
            ) : (
              <ArrowRight className="size-5" aria-hidden="true" />
            )}
          </span>
        </button>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex min-h-11 items-center gap-2 px-2 font-semibold ${dark ? "text-white/85 hover:text-white" : "text-ink/80 hover:text-ink"}`}
        >
          <WhatsAppIcon className="size-5" />
          <span className="link-draw">Or WhatsApp us</span>
        </a>
      </div>
      <p aria-live="polite" className={`text-sm ${status === "error" ? (dark ? "text-[#ffb4a8]" : "text-[#b42318]") : sub}`}>
        {status === "error"
          ? `Sorry, your message could not be sent. Please try again, call ${site.contact.phoneDisplay} or email ${site.contact.email}.`
          : "Your details go only to our office and are used to reply to you. See our Privacy Policy."}
      </p>
    </form>
  );
}
