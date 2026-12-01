import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { PageHero } from "@/components/sections";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your personal information in line with the Protection of Personal Information Act (POPIA).`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPage() {
  const c = site.contact;
  return (
    <>
      <PageHero
        eyebrow="Privacy Policy"
        title="How we look after your information."
        intro="This policy explains, in plain language, what personal information we collect and how we protect it under the Protection of Personal Information Act 4 of 2013 (POPIA)."
      />
      <section className="py-16 md:py-24">
        <div className="wrap">
          <div className="max-w-3xl space-y-10 text-lg text-muted [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:font-medium [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
            <div>
              <h2>Who we are</h2>
              <p className="mt-3">
                {site.legalName} is the responsible party for personal information collected through this website. You can
                reach us at {c.addressLines.join(", ")}, by phone on{" "}
                <a href={c.phoneLink} className="font-bold text-green-deep underline">
                  {c.phoneDisplay}
                </a>{" "}
                or by email at{" "}
                <a href={`mailto:${c.email}`} className="font-bold break-all text-green-deep underline">
                  {c.email}
                </a>
                .
              </p>
            </div>
            <div>
              <h2>What we collect</h2>
              <p className="mt-3">When you contact us, you may give us:</p>
              <ul className="mt-3">
                <li>your name, email address and phone number;</li>
                <li>the subject of your enquiry and any message you choose to add.</li>
              </ul>
              <p className="mt-3">
                This website has no user accounts and does not keep a database. When you use the contact form, your message
                is passed by FormSubmit (formsubmit.co), an email forwarding service, straight to our office inbox.
              </p>
            </div>
            <div>
              <h2>Why we use it</h2>
              <p className="mt-3">
                We only use your information to reply to your enquiry and, if you become a client, to give you legal
                services. We do not sell your information or use it for unrelated marketing.
              </p>
            </div>
            <div>
              <h2>Who we share it with</h2>
              <p className="mt-3">
                We only share information where it is needed for your matter or where the law requires it. Messages you send
                through the contact form pass through FormSubmit, and messages on WhatsApp or by email pass through those services, under their own privacy policies. The map on this
                site is provided by Google Maps.
              </p>
            </div>
            <div>
              <h2>How we protect it</h2>
              <p className="mt-3">
                We take reasonable technical and organisational steps to keep your personal information safe, and we keep it
                only for as long as we need it or the law requires.
              </p>
            </div>
            <div>
              <h2>Your rights under POPIA</h2>
              <ul className="mt-3">
                <li>ask what personal information we hold about you;</li>
                <li>ask us to correct or delete your information;</li>
                <li>object to us processing your information;</li>
                <li>
                  lodge a complaint with the Information Regulator of South Africa (
                  <a
                    href="https://inforegulator.org.za"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-green-deep underline"
                  >
                    inforegulator.org.za
                  </a>
                  ).
                </li>
              </ul>
              <p className="mt-3">
                To use any of these rights, email{" "}
                <a href={`mailto:${c.email}`} className="font-bold break-all text-green-deep underline">
                  {c.email}
                </a>
                .
              </p>
            </div>
            <div>
              <h2>Changes to this policy</h2>
              <p className="mt-3">We may update this policy from time to time. The latest version is always on this page.</p>
            </div>
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy-policy" }])} />
    </>
  );
}
