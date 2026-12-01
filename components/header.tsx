"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { site } from "@/content/site";

const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact Us" },
];

/** Floating white pill menu bar that sits over the top of every page */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Lock page scroll while the phone menu is open; close it with Escape
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Slightly stronger shadow once the page has scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 md:px-6 md:pt-4">
      <div
        className={`mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-6 rounded-full bg-white pr-2 pl-5 text-ink ring-1 ring-ink/5 transition-shadow duration-300 md:h-[4.5rem] md:pl-7 ${
          scrolled ? "shadow-[0_14px_40px_-16px_rgb(14_28_26/0.5)]" : "shadow-[0_10px_30px_-18px_rgb(14_28_26/0.45)]"
        }`}
      >
        <Link href="/" className="shrink-0" aria-label={`${site.name} – home`} onClick={() => setOpen(false)}>
          <Image src="/images/logo.png" alt={site.legalName} width={1263} height={326} priority className="h-9 w-auto md:h-10" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`rounded-full px-4 py-2.5 text-[0.95rem] font-semibold transition-colors ${
                isActive(item.href) ? "bg-green/15 text-green-deep" : "text-ink/75 hover:bg-ink/5 hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <a href={site.contact.phoneLink} className="btn-pill btn-pill-dark ml-3 min-h-12 py-1 pl-5 text-[0.95rem]">
            {site.contact.phoneDisplay}
            <span className="btn-pill-icon size-10">
              <Phone className="size-[18px]" aria-hidden="true" />
            </span>
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href={site.contact.phoneLink}
            aria-label={`Call ${site.contact.phoneDisplay}`}
            className="inline-flex size-12 items-center justify-center rounded-full bg-green text-ink"
          >
            <Phone className="size-5" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="inline-flex size-12 items-center justify-center rounded-full bg-ink text-white"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            tabIndex={-1}
            onClick={() => setOpen(false)}
            className="fixed inset-0 -z-10 bg-ink/50 backdrop-blur-sm md:hidden"
          />
          <div id="mobile-menu" className="menu-drop mx-auto mt-2 max-w-[1240px] rounded-[1.75rem] bg-white p-3 text-ink shadow-[0_24px_60px_-20px_rgb(14_28_26/0.6)] md:hidden">
            <nav aria-label="Mobile" className="flex flex-col">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`rounded-2xl px-4 py-4 font-serif text-2xl ${isActive(item.href) ? "bg-green/15 text-green-deep" : ""}`}
                >
                  {item.label}
                </Link>
              ))}
              <a href={site.contact.phoneLink} className="btn-pill btn-pill-primary mt-3">
                Call {site.contact.phoneDisplay}
                <span className="btn-pill-icon">
                  <Phone className="size-5" aria-hidden="true" />
                </span>
              </a>
              <p className="px-4 pt-4 pb-2 text-center text-sm text-muted">
                {site.contact.addressLines.join(", ")} {site.contact.addressNote}
              </p>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
