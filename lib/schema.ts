/**
 * Structured data (JSON-LD) helps Google understand the business:
 * who it is, where it is, what it offers and the answers to common questions.
 */
import { geo, site } from "@/content/site";

const firmId = `${site.url}/#firm`;

export function firmSchema() {
  const c = site.contact;
  return {
    "@context": "https://schema.org",
    "@type": ["LegalService", "LocalBusiness"],
    "@id": firmId,
    name: site.legalName,
    alternateName: site.name,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    logo: `${site.url}/images/logo.png`,
    image: `${site.url}/images/og.jpg`,
    telephone: "+27823752708",
    email: c.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: c.addressLines[0],
      addressLocality: "Krugersdorp",
      addressRegion: "Gauteng",
      addressCountry: "ZA",
    },
    geo: { "@type": "GeoCoordinates", latitude: geo.latitude, longitude: geo.longitude },
    hasMap: c.mapLink,
    areaServed: [
      { "@type": "City", name: "Krugersdorp" },
      { "@type": "AdministrativeArea", name: "Mogale City" },
      { "@type": "AdministrativeArea", name: "West Rand" },
    ],
    knowsAbout: site.services.map((s) => s.title),
    employee: {
      "@type": "Person",
      name: site.attorney.name,
      jobTitle: "Attorney",
      hasCredential: { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "LLB" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "University of Pretoria" },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Legal services",
      itemListElement: site.services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, url: `${site.url}/services/${s.slug}` },
      })),
    },
    sameAs: [c.facebook],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    inLanguage: "en-ZA",
    publisher: { "@id": firmId },
  };
}

export function faqSchema(items: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}

export function serviceSchema(name: string, description: string, slug: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${site.url}/services/${slug}`,
    serviceType: name,
    provider: { "@id": firmId },
    areaServed: { "@type": "AdministrativeArea", name: "West Rand" },
  };
}
