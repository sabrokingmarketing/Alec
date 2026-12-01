import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { site, whatsappLink } from "@/content/site";
import { FacebookIcon, WhatsAppIcon } from "./icons";

export function Footer() {
  const c = site.contact;
  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <Image src="/images/logo.png" alt={site.legalName} width={1263} height={326} className="h-12 w-auto" />
          <p className="mt-6 max-w-sm text-soft">
            {site.tagline} {site.attorney.name} {site.attorney.qualification}, {c.addressLines[1]}.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={c.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Find us on Facebook"
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 transition hover:border-teal hover:text-teal"
            >
              <FacebookIcon className="size-5" />
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 transition hover:border-green hover:text-green"
            >
              <WhatsAppIcon className="size-5" />
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          <h2 className="eyebrow text-teal">Services</h2>
          <ul className="mt-5 space-y-1">
            {site.services.map((sv) => (
              <li key={sv.slug}>
                <Link href={`/services/${sv.slug}`} className="link-draw inline-block py-1 text-sm text-white/85 hover:text-white">
                  {sv.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="eyebrow text-teal">Pages</h2>
          <ul className="mt-5 space-y-1">
            {[
              ["/", "Home"],
              ["/services", "Services"],
              ["/contact", "Contact Us"],
              ["/privacy-policy", "Privacy Policy"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="link-draw inline-block py-1.5 text-white/85 hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="eyebrow text-teal">Contact</h2>
          <ul className="mt-5 space-y-4 text-white/85">
            <li>
              <a href={c.phoneLink} className="flex items-center gap-3 py-1 hover:text-white">
                <Phone className="size-5 shrink-0 text-green" aria-hidden="true" />
                {c.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${c.email}`} className="flex items-center gap-3 py-1 break-all hover:text-white">
                <Mail className="size-5 shrink-0 text-green" aria-hidden="true" />
                {c.email}
              </a>
            </li>
            <li>
              <a href={c.mapLink} target="_blank" rel="noopener noreferrer" className="flex gap-3 py-1 hover:text-white">
                <MapPin className="mt-0.5 size-5 shrink-0 text-green" aria-hidden="true" />
                <span>
                  {c.addressLines.join(", ")}
                  <br />
                  {c.addressNote}
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-6 text-sm text-soft md:flex-row md:justify-between">
          <p>© {site.legalName} All rights reserved. Stock photos: Freepik.</p>
          <Link href="/privacy-policy" className="link-draw self-start hover:text-white md:self-auto">
            Privacy Policy (POPIA)
          </Link>
        </div>
      </div>
    </footer>
  );
}
