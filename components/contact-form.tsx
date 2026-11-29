"use client";

import { useState, type FormEvent } from "react";
import { Mail } from "lucide-react";
import { site, whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "./icons";

type Fields = { name: string; email: string; phone: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", phone: "", subject: "", message: "" };

/**
 * No server needed: the form puts the message together and opens
 * WhatsApp (or the visitor's email app) with everything filled in.
 */
export function ContactForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [f, setF] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState<null | "whatsapp" | "email">(null);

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

  const body = () =>
    `Name: ${f.name}\nEmail: ${f.email}\nPhone: ${f.phone}\nSubject: ${f.subject}${f.message ? `\n\n${f.message}` : ""}`;

  const send = (via: "whatsapp" | "email") => (ev?: FormEvent) => {
    ev?.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    if (via === "whatsapp") {
      window.open(whatsappLink(body()), "_blank", "noopener,noreferrer");
    } else {
      window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body())}`;
    }
    setOpened(via);
  };

  const dark = tone === "dark";
  const label = `block text-sm font-semibold ${dark ? "text-white" : "text-ink"}`;
  const input = `mt-2 block w-full rounded-xl border px-4 py-3.5 text-base outline-none transition focus:border-green focus:ring-2 focus:ring-green/40 ${
    dark ? "border-white/20 bg-white/5 text-white placeholder:text-white/40" : "border-line bg-surface text-ink placeholder:text-muted/70"
  }`;
  const err = `mt-1.5 text-sm font-medium ${dark ? "text-[#ffb4a8]" : "text-[#b42318]"}`;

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
    <form noValidate onSubmit={send("whatsapp")} className="grid gap-5">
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
          Your Message <span className={dark ? "font-normal text-soft" : "font-normal text-muted"}>(optional)</span>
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
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="btn btn-primary">
          <WhatsAppIcon className="size-5" />
          Send on WhatsApp
        </button>
        <button type="button" onClick={send("email")} className={`btn ${dark ? "btn-ghost-dark" : "btn-ghost"}`}>
          <Mail className="size-5" aria-hidden="true" />
          Send by email
        </button>
      </div>
      <p aria-live="polite" className={`text-sm ${dark ? "text-soft" : "text-muted"}`}>
        {opened === "whatsapp" && "WhatsApp has opened with your message filled in. Press send there to reach us."}
        {opened === "email" && "Your email app has opened with your message filled in. Press send there to reach us."}
        {!opened && "Your details are only used to reply to you. See our Privacy Policy."}
      </p>
    </form>
  );
}
