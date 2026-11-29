import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { ContactBand, PageHero, ServicesList, Situations } from "@/components/sections";

export const metadata: Metadata = {
  title: "Legal Services in Krugersdorp & West Rand",
  description:
    "Criminal law, 24 hour bail, divorce, maintenance, antenuptial agreements, civil litigation, third party claims, record expungement and property in Krugersdorp.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Legal services in Krugersdorp and the West Rand."
        intro="From criminal defence and 24 hour bail to divorce, antenuptial agreements and selling your property. Here is everything we help with."
      />
      <ServicesList withHeader={false} />
      <Situations />
      <ContactBand />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
    </>
  );
}
