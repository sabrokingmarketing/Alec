import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-11-29";
  return [
    { url: site.url, lastModified, changeFrequency: "monthly", priority: 1, images: [`${site.url}/images/og.jpg`] },
    { url: `${site.url}/services`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...site.services.map((s) => ({
      url: `${site.url}/services/${s.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: s.slug === "24-hour-bail-applications" || s.slug === "criminal-law" ? 0.9 : 0.8,
    })),
    { url: `${site.url}/contact`, lastModified, changeFrequency: "yearly", priority: 0.8 },
    { url: `${site.url}/privacy-policy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
