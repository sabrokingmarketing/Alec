import Image from "next/image";
import { ArrowUpRight, Clock, MapPin, Phone, Scale } from "lucide-react";
import { site, whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "@/components/icons";
import { BailMoment, ContactBand, Faq, ServicesList, Situations } from "@/components/sections";

export const metadata = { alternates: { canonical: "/" }, openGraph: { url: "/" } };

export default function Home() {
  const c = site.contact;
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-ink text-white">
        <Image
          src="/images/acacia.png"
          alt=""
          width={538}
          height={297}
          priority
          className="pointer-events-none absolute -left-40 -bottom-16 w-[40rem] decor-tree md:w-[60rem]"
        />
        <div className="wrap relative grid min-h-[calc(100svh-5rem)] items-center gap-12 py-14 md:py-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7" data-enter>
            <p className="eyebrow text-teal">Krugersdorp CBD · West Rand</p>
            <h1 className="mt-5 font-serif text-[3.25rem] leading-[0.98] font-medium sm:text-7xl xl:text-[5.75rem]">
              Your local <span className="text-green">West Rand</span> attorneys.
            </h1>
            <p className="mt-7 max-w-xl text-lg text-soft md:text-xl">
              Antenuptial agreements, property sales and 24 hour bail applications from {site.attorney.name}{" "}
              {site.attorney.qualification}, at {c.addressLines[0]}, opposite Krugersdorp SAPS.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={c.phoneLink} className="btn btn-primary">
                <Phone className="size-5" aria-hidden="true" />
                Call {c.phoneDisplay}
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-dark">
                <WhatsAppIcon className="size-5" />
                WhatsApp us
              </a>
            </div>
            <ul className="mt-12 grid gap-4 border-t border-white/10 pt-8 text-sm sm:grid-cols-3">
              {[
                { Icon: Clock, text: "24 hour bail applications" },
                { Icon: MapPin, text: "Opposite Krugersdorp SAPS" },
                { Icon: Scale, text: `${site.attorney.qualification}` },
              ].map(({ Icon, text }) => (
                <li key={text} className="flex items-center gap-3 font-semibold text-white/90">
                  <Icon className="size-5 shrink-0 text-green" aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5" data-enter>
            <a
              href={c.phoneLink}
              className="photo-zoom group relative block aspect-[4/5] max-h-[38rem] w-full overflow-hidden rounded-3xl"
              aria-label={`Got arrested? We offer 24 hour bail applications. Call ${c.phoneDisplay}`}
            >
              <Image
                src="/images/handcuffs.jpg"
                alt="Hands in handcuffs behind a person's back"
                fill
                priority
                sizes="(min-width:1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-ink/90 p-6 backdrop-blur md:inset-x-5 md:bottom-5">
                <p className="eyebrow text-teal">Got arrested?</p>
                <p className="mt-2 font-serif text-3xl leading-tight font-medium">We offer 24 hour bail applications.</p>
                <span className="mt-4 inline-flex items-center gap-2 font-bold text-green">
                  Call us now
                  <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <Situations />
      <ServicesList />
      <BailMoment />

      {/* ---------- Your attorney + map ---------- */}
      <section aria-labelledby="attorney-title" className="py-20 md:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-teal-deep">Your attorney</p>
            <h2 id="attorney-title" className="mt-4 font-serif text-4xl leading-[1.05] font-medium md:text-6xl">
              {site.attorney.name}, {site.attorney.qualification}.
            </h2>
            <p className="mt-6 text-lg text-muted">
              A local West Rand practice in Krugersdorp CBD, right opposite Krugersdorp SAPS. Criminal defence and bail,
              divorce and maintenance, civil disputes, third party claims and property sales are all handled from one
              office close to home.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={c.mapLink} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <MapPin className="size-5" aria-hidden="true" />
                Get directions
              </a>
              <a href={`mailto:${c.email}`} className="btn btn-ghost">
                Email us
              </a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-line bg-surface">
              <iframe
                src={c.mapEmbed}
                title={`Map showing ${site.name} at ${c.addressLines.join(", ")}`}
                className="block h-[22rem] w-full md:h-[30rem]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <Faq />
      <ContactBand />
    </>
  );
}
