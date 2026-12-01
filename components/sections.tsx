import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone, Plus } from "lucide-react";
import { site, whatsappLink } from "@/content/site";
import { ServiceIcon, WhatsAppIcon } from "./icons";
import { ContactForm } from "./contact-form";

/** Small heading block used at the top of sections */
export function SectionHead({
  eyebrow,
  title,
  intro,
  dark = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <p className={`eyebrow ${dark ? "text-teal" : "text-teal-deep"}`}>{eyebrow}</p>
      <h2 className={`mt-4 font-serif text-4xl leading-[1.05] font-medium md:text-6xl ${dark ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {intro && <p className={`mt-5 text-lg ${dark ? "text-soft" : "text-muted"}`}>{intro}</p>}
    </div>
  );
}

/** The four promotions from the original homepage, as photo cards */
export function Situations() {
  return (
    <section aria-labelledby="situations-title" className="py-20 md:py-28">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow text-teal-deep">How we can help</p>
            <h2 id="situations-title" className="mt-4 font-serif text-4xl leading-[1.05] font-medium md:text-6xl">
              Marriage, property, arrests and a clean record.
            </h2>
          </div>
          <p className="max-w-sm text-lg text-muted">Find your situation below and give us a call. We will take it from there.</p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {site.situations.map((s) => (
            <li key={s.eyebrow}>
              <a
                href={site.contact.phoneLink}
                className="card-lift photo-zoom group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={s.image} alt={s.alt} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-2xl font-medium">{s.eyebrow}</h3>
                  <p className="mt-2 text-muted">{s.text}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 font-bold text-green-deep">
                    Call us now
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The full list of services, editorial rows */
export function ServicesList({ withHeader = true }: { withHeader?: boolean }) {
  return (
    <section id="services" aria-label="Services" className="bg-surface py-20 md:py-28">
      <div className="wrap">
        {withHeader && (
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead eyebrow="Services" title="Ten ways we help West Rand clients." />
            <Link href="/services" className="btn-pill btn-pill-dark self-start md:self-auto">
              See all services
              <span className="btn-pill-icon">
                <ArrowRight className="size-5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        )}
        <ul className={`grid gap-x-14 md:grid-cols-2 ${withHeader ? "mt-12" : ""}`}>
          {site.services.map((s, i) => (
            <li key={s.slug} id={s.slug} className="border-t border-line py-8">
              <div className="flex gap-5">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-green/15 text-green-deep">
                  <ServiceIcon name={s.icon} className="size-6" />
                </span>
                <div>
                  <p className="text-sm font-bold text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-1 font-serif text-xl font-medium tracking-[0.04em] uppercase md:text-2xl">
                    <Link href={`/services/${s.slug}`} className="link-draw hover:text-green-deep">
                      {s.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-muted">{s.text}</p>
                  {"link" in s && s.link ? (
                    <a
                      href={s.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-3 inline-flex items-center gap-1.5 py-1 text-sm font-bold text-green-deep"
                    >
                      <span className="link-draw">{s.link.label}</span>
                      <ArrowUpRight
                        className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <Link
                      href={`/services/${s.slug}`}
                      className="group mt-3 inline-flex items-center gap-1.5 py-1 text-sm font-bold text-green-deep"
                      aria-label={`Read more about ${s.title}`}
                    >
                      <span className="link-draw">Read more</span>
                      <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The one "moment": words light up as the section scrolls into view */
export function BailMoment() {
  const words = "Got arrested? We offer 24 hour bail applications. Round-the-clock help, anytime you need it.".split(" ");
  const accent = new Set(["24", "hour", "bail"]);
  return (
    <section aria-label="24 hour bail applications" className="relative overflow-hidden bg-ink py-24 text-white md:py-36">
      <Image
        src="/images/acacia.png"
        alt=""
        width={538}
        height={297}
        className="pointer-events-none absolute -right-24 -bottom-10 w-[34rem] decor-tree md:w-[48rem]"
      />
      <div className="wrap relative">
        <p className="eyebrow text-teal">Available 24 hours</p>
        <p className="lightup mt-6 max-w-5xl font-serif text-4xl leading-[1.1] font-medium md:text-7xl">
          {words.map((w, i) => (
            <Fragment key={i}>
              <span className={accent.has(w) ? "accent" : undefined}>{w}</span>{" "}
            </Fragment>
          ))}
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href={site.contact.phoneLink} className="btn-pill btn-pill-primary">
            Call {site.contact.phoneDisplay}
            <span className="btn-pill-icon">
              <Phone className="size-5" aria-hidden="true" />
            </span>
          </a>
          <a href={whatsappLink("Hi, I need help with a bail application.")} target="_blank" rel="noopener noreferrer" className="btn-pill btn-pill-glass">
            WhatsApp us
            <span className="btn-pill-icon">
              <WhatsAppIcon className="size-5" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="bg-surface py-20 md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow text-teal-deep">Questions</p>
          <h2 id="faq-title" className="mt-4 font-serif text-4xl leading-[1.05] font-medium md:text-6xl">
            Questions clients ask.
          </h2>
          <p className="mt-5 text-lg text-muted">Got questions? Feel free to reach out.</p>
          <a href={site.contact.phoneLink} className="btn-pill btn-pill-dark mt-8">
            Call {site.contact.phoneDisplay}
            <span className="btn-pill-icon">
              <Phone className="size-5" aria-hidden="true" />
            </span>
          </a>
        </div>
        <div className="lg:col-span-7">
          {site.faqs.map((f) => (
            <details key={f.q} className="group border-t border-line last:border-b">
              <summary className="flex items-start justify-between gap-6 py-6 text-lg font-bold md:text-xl">
                {f.q}
                <span className="faq-plus mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-line group-hover:border-ink">
                  <Plus className="size-4" aria-hidden="true" />
                </span>
              </summary>
              <p className="-mt-1 max-w-2xl pb-7 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactDetails({ dark = false }: { dark?: boolean }) {
  const c = site.contact;
  const row = `flex gap-4 py-4 border-t ${dark ? "border-white/10" : "border-line"}`;
  const icon = `mt-0.5 size-5 shrink-0 ${dark ? "text-green" : "text-green-deep"}`;
  const sub = dark ? "text-soft" : "text-muted";
  return (
    <ul className="text-lg">
      <li className={row}>
        <Phone className={icon} aria-hidden="true" />
        <div>
          <p className={`text-sm ${sub}`}>Call</p>
          <a href={c.phoneLink} className="link-draw font-bold">
            {c.phoneDisplay}
          </a>
        </div>
      </li>
      <li className={row}>
        <Mail className={icon} aria-hidden="true" />
        <div className="min-w-0">
          <p className={`text-sm ${sub}`}>Email</p>
          <a href={`mailto:${c.email}`} className="link-draw font-bold break-all">
            {c.email}
          </a>
        </div>
      </li>
      <li className={row}>
        <MapPin className={icon} aria-hidden="true" />
        <div>
          <p className={`text-sm ${sub}`}>Visit</p>
          <p className="font-bold">{c.addressLines.join(", ")}</p>
          <p className={sub}>{c.addressNote}</p>
          <a href={c.mapLink} target="_blank" rel="noopener noreferrer" className={`mt-1 inline-flex items-center gap-1 py-1 text-base font-bold ${dark ? "text-green" : "text-green-deep"}`}>
            <span className="link-draw">Get directions</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </li>
      {c.hours && (
        <li className={row}>
          <span className={icon} />
          <p>{c.hours}</p>
        </li>
      )}
    </ul>
  );
}

/** Dark contact band with details + form, used at the bottom of pages */
export function ContactBand() {
  return (
    <section id="contactus" aria-labelledby="contact-title" className="bg-ink py-20 text-white md:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow text-teal">Contact Us</p>
          <h2 id="contact-title" className="mt-4 font-serif text-4xl leading-[1.05] font-medium md:text-6xl">
            Got questions? Feel free to reach out.
          </h2>
          <p className="mt-5 text-lg text-soft">
            {site.attorney.name} {site.attorney.qualification}
          </p>
          <div className="mt-8">
            <ContactDetails dark />
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-ink-2 p-6 md:p-10 lg:col-span-7">
          <h3 className="font-serif text-3xl font-medium">Send us a message</h3>
          <p className="mt-2 mb-8 text-soft">Fill in your details and your message goes straight to our office inbox.</p>
          <ContactForm tone="dark" />
        </div>
      </div>
    </section>
  );
}

/** Small dark banner at the top of inner pages */
export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <Image
        src="/images/acacia.png"
        alt=""
        width={538}
        height={297}
        priority
        className="pointer-events-none absolute -right-20 bottom-0 w-[30rem] decor-tree md:w-[44rem]"
      />
      <div className="wrap relative pt-36 pb-20 md:pt-48 md:pb-28" data-enter>
        <p className="eyebrow text-teal">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-[1.02] font-medium md:text-7xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-soft md:text-xl">{intro}</p>
      </div>
    </section>
  );
}

/** Stylised street-map ground, shown behind the live Google map (and on its own if the map cannot load) */
function MapArt() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <rect width="400" height="300" fill="#0e1c1a" />
      <g fill="#142926">
        {[0, 1, 2, 3, 4].map((c) =>
          [0, 1, 2, 3].map((r) => (
            <rect key={`${c}-${r}`} x={c * 88 - 20} y={r * 80 - 10} width="74" height="66" rx="8" />
          )),
        )}
      </g>
      <g stroke="#1d3a35" strokeWidth="3" fill="none">
        <path d="M-10 228 C 90 200, 160 250, 410 196" />
        <path d="M250 -10 L 300 310" />
      </g>
      <path d="M-10 140 L 410 112" stroke="#6db7c0" strokeOpacity="0.35" strokeWidth="5" fill="none" />
      <g transform="translate(196 92)">
        <circle r="34" fill="#86c542" className="map-pulse" />
        <circle r="16" fill="#86c542" fillOpacity="0.25" />
        <path d="M0 -26 C -11 -26 -18 -18 -18 -8 C -18 6 0 20 0 20 C 0 20 18 6 18 -8 C 18 -18 11 -26 0 -26 Z" fill="#86c542" />
        <circle cy="-9" r="6" fill="#0e1c1a" />
      </g>
    </svg>
  );
}

/** Location card: live map + address that opens Google Maps */
export function LocationCard({ tall = false }: { tall?: boolean }) {
  const c = site.contact;
  return (
    <div className={`relative overflow-hidden rounded-3xl border border-line bg-ink ${tall ? "h-[30rem] md:h-[34rem]" : "h-[28rem] md:h-[32rem]"}`}>
      <MapArt />
      <iframe
        src={c.mapEmbed}
        title={`Map showing ${site.name} at ${c.addressLines.join(", ")}`}
        className="absolute inset-0 h-full w-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white p-5 shadow-[0_20px_50px_-20px_rgb(14_28_26/0.6)] sm:inset-x-auto sm:left-5 sm:bottom-5 sm:w-[22rem] md:p-6">
        <p className="eyebrow text-teal-deep">Find us</p>
        <a
          href={c.mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-2 flex items-start gap-3"
          aria-label={`Open ${c.addressLines.join(", ")} in Google Maps`}
        >
          <span className="mt-1 inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-green text-ink">
            <MapPin className="size-[18px]" aria-hidden="true" />
          </span>
          <span>
            <span className="link-draw font-serif text-[1.45rem] leading-tight font-medium text-ink">
              {c.addressLines[0]}, {c.addressLines[1]}
            </span>
            <span className="mt-1 block text-sm text-muted">Opposite Krugersdorp SAPS</span>
          </span>
        </a>
        <a
          href={c.mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary mt-5 min-h-11 w-full text-[0.95rem]"
        >
          Open in Google Maps
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
