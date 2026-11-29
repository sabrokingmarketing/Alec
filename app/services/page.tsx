import type { Metadata } from "next";
import { ContactBand, PageHero, ServicesList, Situations } from "@/components/sections";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Criminal law, 24 hour bail applications, civil litigation, antenuptial agreements, maintenance, divorce, third party claims, expungement of criminal records, property and firearm licenses in Krugersdorp.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services" },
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
    </>
  );
}
