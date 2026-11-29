import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { ContactDetails, PageHero } from "@/components/sections";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Call ${site.contact.phoneDisplay}, email ${site.contact.email} or visit 111 Commissioner Street, Krugersdorp CBD, opposite Krugersdorp SAPS.`,
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

export default function ContactPage() {
  const c = site.contact;
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Got questions? Feel free to reach out."
        intro={`Call, WhatsApp or email ${site.attorney.name} ${site.attorney.qualification}, or visit the office opposite Krugersdorp SAPS.`}
      />
      <section aria-label="Contact details and form" className="py-20 md:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-4xl font-medium md:text-5xl">Our details</h2>
            <div className="mt-8">
              <ContactDetails />
            </div>
          </div>
          <div className="rounded-3xl border border-line bg-surface p-6 md:p-10 lg:col-span-7">
            <h2 className="font-serif text-3xl font-medium md:text-4xl">Send us a message</h2>
            <p className="mt-2 mb-8 text-muted">Fill in your details and send them straight to us on WhatsApp or by email.</p>
            <ContactForm />
          </div>
        </div>
      </section>
      <section aria-label="Map" className="pb-20 md:pb-28">
        <div className="wrap">
          <div className="overflow-hidden rounded-3xl border border-line bg-surface">
            <iframe
              src={c.mapEmbed}
              title={`Map showing ${site.name} at ${c.addressLines.join(", ")}`}
              className="block h-[24rem] w-full md:h-[32rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
