import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, GraduationCap, MapPin, Phone, Scale } from "lucide-react";
import { site, whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { faqSchema } from "@/lib/schema";
import { BailMoment, ContactBand, Faq, LocationCard, ServicesList, Situations } from "@/components/sections";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const c = site.contact;
  return (
    <>
      {/* ---------- Hero: full-bleed photograph, text bottom-left ---------- */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <Image
          src="/images/hero-law-books.jpg"
          alt="Antique leather-bound law books on a dark wooden shelf"
          fill
          priority
          sizes="100vw"
          className="hero-photo -z-20 object-cover object-[80%_center]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(14_28_26/0.96)_0%,rgb(14_28_26/0.86)_42%,rgb(14_28_26/0.35)_100%)]"
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-ink to-transparent" />

        <div className="wrap flex min-h-svh flex-col justify-end pt-32 pb-10 md:pt-40 md:pb-12">
          <div className="max-w-3xl" data-enter>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 py-1.5 pr-4 pl-1.5 text-sm font-semibold backdrop-blur">
              <span className="inline-flex size-7 items-center justify-center rounded-full bg-green text-ink">
                <Clock className="size-4" aria-hidden="true" />
              </span>
              24 hour bail applications
            </p>
            <h1 className="mt-6 font-serif text-[3.1rem] leading-[0.98] font-medium sm:text-7xl xl:text-[5.5rem]">
              Your local <span className="text-green">West Rand</span> attorneys.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/80 md:text-xl">
              Criminal defence, bail, divorce, antenuptial agreements and property, from {site.attorney.name}{" "}
              {site.attorney.qualification} in Krugersdorp CBD.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={c.phoneLink} className="btn-pill btn-pill-light">
                Call {c.phoneDisplay}
                <span className="btn-pill-icon">
                  <Phone className="size-5" aria-hidden="true" />
                </span>
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-pill btn-pill-glass">
                WhatsApp us
                <span className="btn-pill-icon">
                  <WhatsAppIcon className="size-5" />
                </span>
              </a>
            </div>
          </div>

          <ul className="mt-16 grid gap-8 border-t border-white/15 pt-8 md:mt-20 md:grid-cols-3 md:gap-10" data-enter>
            {[
              {
                Icon: Clock,
                title: "Round-the-clock bail",
                text: "Arrested? We offer 24 hour bail applications, anytime you need it.",
              },
              {
                Icon: MapPin,
                title: "Opposite Krugersdorp SAPS",
                text: `${c.addressLines[0]}, ${c.addressLines[1]}.`,
              },
              {
                Icon: Scale,
                title: "Ten legal services",
                text: "Criminal, family, civil and property matters, handled from one local office.",
              },
            ].map(({ Icon, title, text }) => (
              <li key={title} className="flex gap-5">
                <Icon className="mt-1 size-9 shrink-0 text-green" strokeWidth={1.3} aria-hidden="true" />
                <div>
                  <h2 className="font-serif text-2xl font-medium">{title}</h2>
                  <p className="mt-1.5 text-white/75">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- About: statement + photo + fact cards ---------- */}
      <section aria-labelledby="about-title" className="py-20 md:py-28">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
            <h2 id="about-title" className="font-serif text-[2rem] leading-[1.15] font-medium md:text-[2.75rem] lg:col-span-7">
              A local practice in the heart of Krugersdorp,{" "}
              <span className="text-muted">
                helping West Rand families and businesses with criminal, family, civil and property matters.
              </span>
            </h2>
            <div className="lg:col-span-5 lg:pt-2">
              <p className="text-lg text-muted">
                {site.attorney.name} {site.attorney.qualification} runs the practice from {c.addressLines[0]}, right
                opposite Krugersdorp SAPS. From a 24 hour bail application to selling your home, it is one office and one
                phone number.
              </p>
              <Link href="/services" className="btn-pill btn-pill-dark mt-8">
                View all services
                <span className="btn-pill-icon">
                  <ArrowRight className="size-5" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-12">
            <div className="photo-zoom relative min-h-[22rem] overflow-hidden rounded-3xl lg:col-span-7 lg:min-h-0">
              <Image
                src="/images/gavel-desk.jpg"
                alt="A judge's gavel on law books beside handcuffs and reading glasses"
                fill
                sizes="(min-width:1024px) 58vw, 100vw"
                className="object-cover"
              />
              <a
                href={c.phoneLink}
                className="group absolute right-4 bottom-4 left-4 flex items-center justify-between gap-4 rounded-2xl bg-white/95 p-4 pl-5 backdrop-blur sm:right-auto sm:left-5 sm:bottom-5 sm:w-80"
              >
                <span>
                  <span className="block text-sm text-muted">Got arrested?</span>
                  <span className="block font-bold text-ink">Call {c.phoneDisplay}</span>
                </span>
                <span className="inline-flex size-11 items-center justify-center rounded-full bg-green text-ink transition-transform duration-300 group-hover:-rotate-45">
                  <ArrowRight className="size-5" aria-hidden="true" />
                </span>
              </a>
            </div>

            <ul className="grid gap-5 lg:col-span-5">
              {[
                { big: "24h", text: "Bail applications, round-the-clock, anytime you need it.", Icon: Clock },
                { big: "10", text: "Legal services, from criminal law to property sales.", Icon: BookOpen },
                { big: "LLB", text: `${site.attorney.name}, University of Pretoria.`, Icon: GraduationCap },
              ].map(({ big, text, Icon }) => (
                <li key={big} className="relative overflow-hidden rounded-3xl border border-line bg-surface p-7 md:p-8">
                  <Icon className="absolute top-6 right-6 size-16 text-ink/[0.07]" strokeWidth={1.2} aria-hidden="true" />
                  <p className="font-serif text-6xl leading-none font-medium text-green-deep md:text-7xl">{big}</p>
                  <p className="mt-4 max-w-xs text-lg text-muted">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Situations />
      <ServicesList />
      <BailMoment />

      {/* ---------- Find us ---------- */}
      <section aria-labelledby="attorney-title" className="py-20 md:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-teal-deep">Find us</p>
            <h2 id="attorney-title" className="mt-4 font-serif text-4xl leading-[1.05] font-medium md:text-6xl">
              Right opposite Krugersdorp SAPS.
            </h2>
            <p className="mt-6 text-lg text-muted">
              Visit us at {c.addressLines[0]}, {c.addressLines[1]}. Call ahead on {c.phoneDisplay} or send us a message, and
              we will help you with the next step.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={c.mapLink} target="_blank" rel="noopener noreferrer" className="btn-pill btn-pill-dark">
                Get directions
                <span className="btn-pill-icon">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <LocationCard />
          </div>
        </div>
      </section>

      <Faq />
      <ContactBand />
      <JsonLd data={faqSchema(site.faqs)} />
    </>
  );
}
