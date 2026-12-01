import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { serviceSeo, site, whatsappLink } from "@/content/site";
import { ServiceIcon, WhatsAppIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { ContactBand, LocationCard } from "@/components/sections";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";

/** Build one page per service at build time */
export function generateStaticParams() {
  return site.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const seo = serviceSeo[slug];
  if (!seo) return {};
  const ogImage = seo.image || "/images/og.jpg";
  return {
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `/services/${slug}`,
      images: [{ url: ogImage, width: 1200, height: seo.image ? 800 : 630, alt: seo.imageAlt || site.legalName }],
    },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [ogImage] },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = site.services.find((s) => s.slug === slug);
  const seo = serviceSeo[slug];
  if (!service || !seo) notFound();

  const faqs = (seo.faqs ?? []).map((i) => site.faqs[i]).filter(Boolean);
  const others = site.services.filter((s) => s.slug !== slug);
  const c = site.contact;
  const link = "link" in service ? service.link : undefined;

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-ink text-white">
        <Image src="/images/acacia.png" alt="" width={538} height={297} priority className="decor-tree pointer-events-none absolute -right-20 bottom-0 w-[30rem] md:w-[44rem]" />
        <div className="wrap relative grid items-center gap-12 pt-32 pb-16 md:pt-44 md:pb-24 lg:grid-cols-12">
          <div className={seo.image ? "lg:col-span-7" : "lg:col-span-9"} data-enter>
            <nav aria-label="Breadcrumb" className="text-sm text-soft">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="link-draw hover:text-white">Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/services" className="link-draw hover:text-white">Services</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-white">{service.title}</li>
              </ol>
            </nav>
            <h1 className="mt-6 font-serif text-[2.75rem] leading-[1.02] font-medium sm:text-6xl xl:text-7xl">{seo.h1}</h1>
            <p className="mt-6 max-w-2xl text-lg text-soft md:text-xl">{seo.intro}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={c.phoneLink} className="btn-pill btn-pill-primary">
                Call {c.phoneDisplay}
                <span className="btn-pill-icon">
                  <Phone className="size-5" aria-hidden="true" />
                </span>
              </a>
              {link ? (
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="btn-pill btn-pill-light">
                  {link.label}
                  <span className="btn-pill-icon">
                    <ArrowUpRight className="size-5" aria-hidden="true" />
                  </span>
                </a>
              ) : (
                <a href={whatsappLink(`Hi, I need help with ${service.title.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" className="btn-pill btn-pill-glass">
                  WhatsApp us
                  <span className="btn-pill-icon">
                    <WhatsAppIcon className="size-5" />
                  </span>
                </a>
              )}
            </div>
          </div>
          {seo.image && (
            <div className="lg:col-span-5" data-enter>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-[4/5]">
                <Image src={seo.image} alt={seo.imageAlt} fill priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ---------- How we help + where ---------- */}
      <section aria-labelledby="help-title" className="py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow text-teal-deep">{service.title}</p>
            <h2 id="help-title" className="mt-4 font-serif text-4xl leading-[1.05] font-medium md:text-5xl">
              How we help with {service.title.toLowerCase()}.
            </h2>
            <div className="mt-8 flex gap-5 border-t border-line pt-8">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-green/15 text-green-deep">
                <ServiceIcon name={service.icon} className="size-6" />
              </span>
              <p className="text-lg text-muted">{service.text}</p>
            </div>
            <p className="mt-8 text-lg text-muted">
              Speak directly to {site.attorney.name} {site.attorney.qualification}. Our office is at {c.addressLines[0]},{" "}
              {c.addressLines[1]}, opposite Krugersdorp SAPS, and we help clients across Krugersdorp, Mogale City and the
              wider West Rand.
            </p>
          </div>
          <div className="lg:col-span-6">
            <LocationCard />
          </div>
        </div>
      </section>

      {/* ---------- Questions for this service ---------- */}
      {faqs.length > 0 && (
        <section aria-labelledby="svc-faq" className="bg-surface py-20 md:py-24">
          <div className="wrap max-w-4xl">
            <h2 id="svc-faq" className="font-serif text-4xl font-medium md:text-5xl">Common questions</h2>
            <div className="mt-8">
              {faqs.map((f) => (
                <details key={f.q} className="group border-t border-line last:border-b">
                  <summary className="flex items-start justify-between gap-6 py-6 text-lg font-bold md:text-xl">
                    {f.q}
                    <span className="faq-plus mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-line text-xl leading-none">+</span>
                  </summary>
                  <p className="-mt-1 pb-7 text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <JsonLd data={faqSchema(faqs)} />
        </section>
      )}

      {/* ---------- Other services (internal links) ---------- */}
      <section aria-labelledby="other-title" className="py-20 md:py-24">
        <div className="wrap">
          <h2 id="other-title" className="font-serif text-4xl font-medium md:text-5xl">Other services</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="card-lift group flex h-full items-center gap-4 rounded-2xl border border-line bg-surface p-5">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-green/15 text-green-deep">
                    <ServiceIcon name={s.icon} className="size-5" />
                  </span>
                  <span className="font-serif text-lg font-medium tracking-[0.04em] uppercase">{s.title}</span>
                  <ArrowRight className="ml-auto size-4 shrink-0 text-green-deep transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand />
      <JsonLd
        data={[
          serviceSchema(service.title, seo.description, slug),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${slug}` },
          ]),
        ]}
      />
    </>
  );
}
