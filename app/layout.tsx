import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/eb-garamond";
import "./globals.css";
import { site } from "@/content/site";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { JsonLd } from "@/components/json-ld";
import { firmSchema, websiteSchema } from "@/lib/schema";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.seoTitle,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  publisher: site.legalName,
  category: "Legal services",
  formatDetection: { telephone: true, email: true, address: true },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  other: { "geo.region": "ZA-GP", "geo.placename": "Krugersdorp", "geo.position": "-26.100133;27.763517", ICBM: "-26.100133, 27.763517" },
  openGraph: {
    title: site.seoTitle,
    description: site.description,
    url: "/",
    type: "website",
    locale: "en_ZA",
    siteName: site.name,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: site.legalName }],
  },
  twitter: { card: "summary_large_image", title: site.seoTitle, description: site.description, images: ["/images/og.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-ZA" className="antialiased">
      <body className="flex min-h-svh flex-col">
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-green px-5 py-3 font-bold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <JsonLd data={[firmSchema(), websiteSchema()]} />
      </body>
    </html>
  );
}
