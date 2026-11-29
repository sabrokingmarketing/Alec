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

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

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

  return (
    <header className="sticky top-0 z-40 bg-ink/95 text-white backdrop-blur supports-[backdrop-filter]:bg-ink/85">
      <div className="wrap flex h-20 items-center justify-between gap-6">
        <Link href="/" className="shrink-0" aria-label={`${site.name} – home`} onClick={() => setOpen(false)}>
          <Image
            src="/images/logo.png"
            alt={site.legalName}
            width={1263}
            height={326}
            priority
            className="h-10 w-auto md:h-11"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {nav.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`link-draw py-2 text-[0.95rem] font-semibold ${active ? "text-green" : "text-white/85 hover:text-white"}`}
              >
                {item.label}
              </Link>
            );
          })}
          <a href={site.contact.phoneLink} className="btn btn-primary min-h-11 px-5 text-[0.95rem]">
            <Phone className="size-4" aria-hidden="true" />
            {site.contact.phoneDisplay}
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-white/25 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-20 bottom-0 z-40 bg-ink md:hidden">
          <nav aria-label="Mobile" className="wrap flex h-full flex-col gap-2 pt-8 pb-10">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === item.href ? "page" : undefined}
                className="border-b border-white/10 py-5 font-serif text-3xl"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-auto flex flex-col gap-3">
              <a href={site.contact.phoneLink} className="btn btn-primary w-full">
                <Phone className="size-5" aria-hidden="true" />
                Call {site.contact.phoneDisplay}
              </a>
              <p className="text-center text-sm text-soft">
                {site.contact.addressLines.join(", ")} {site.contact.addressNote}
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
