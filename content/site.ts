/**
 * ALL BUSINESS TEXT LIVES HERE.
 * Change a word here and it changes everywhere on the website.
 * Wording below is taken from the current alecfourieattorneys.co.za website.
 */

export const site = {
  name: "Alec Fourie Attorneys",
  legalName: "Alec Fourie Attorneys Inc.",
  tagline: "Your Local West Rand Attorneys!",
  url: "https://alecfourieattorneys.co.za",
  description:
    "Alec Fourie Attorneys in Krugersdorp CBD, opposite Krugersdorp SAPS. Criminal law, 24 hour bail applications, divorce, maintenance, antenuptial agreements, civil litigation, third party claims, expungement of criminal records and property.",

  attorney: {
    name: "Alec Fourie",
    qualification: "LLB (Pretoria)",
  },

  contact: {
    phoneDisplay: "082 375 2708",
    phoneLink: "tel:+27823752708",
    whatsappNumber: "27823752708", // international format, no leading 0
    email: "info@alecfourieattorneys.co.za",
    addressLines: ["111 Commissioner Street", "Krugersdorp CBD"],
    addressNote: "(Opposite Krugersdorp SAPS)",
    mapLink: "https://maps.app.goo.gl/ZpSkDaugTig4Q2ii7",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3582.962794535393!2d27.763516576607607!3d-26.100133159745898!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e95999404e2a2c3%3A0x5db0753d655bce87!2sAlec%20Fourie%20Attorneys!5e0!3m2!1sen!2sza!4v1736857656386!5m2!1sen!2sza",
    facebook: "https://www.facebook.com/profile.php?id=100063656271906",
    // TODO: Office hours are not on the current website. Add them here, e.g. "Mon–Fri 08:00–17:00".
    hours: "",
  },

  /** Brand colours, taken from the logo. */
  brand: {
    green: "#86C542", // acacia tree
    teal: "#6DB7C0", // "ALEC FOURIE ATTORNEYS INC." lettering
    ink: "#0E1C1A",
  },

  /** The four promotions from the current homepage. */
  situations: [
    {
      eyebrow: "Getting Married?",
      text: "Let us assist you with your antenuptial agreement!",
      image: "/images/wedding-rings.jpg",
      alt: "Two wedding rings resting on a wooden surface",
    },
    {
      eyebrow: "Selling Your Property?",
      text: "Let us list and sell your property! Your one stop shop!",
      image: "/images/property-for-sale.jpg",
      alt: "A modern house with a red For Sale sign in the garden",
    },
    {
      eyebrow: "Got arrested?",
      text: "We offer 24 hour bail applications.",
      image: "/images/handcuffs.jpg",
      alt: "Hands in handcuffs behind a person's back",
    },
    {
      eyebrow: "Criminal record?",
      text: "We can help you clear your name.",
      image: "/images/criminal-record.jpg",
      alt: "A man holding his hand to his forehead",
    },
  ],

  services: [
    {
      slug: "criminal-law",
      title: "Criminal Law",
      icon: "scale",
      text: "Providing expert defense and representation in criminal cases to protect your rights and ensure a fair trial.",
    },
    {
      slug: "24-hour-bail-applications",
      title: "24 Hour Bail Applications",
      icon: "clock",
      text: "Offering round-the-clock assistance to secure bail promptly and efficiently, anytime you need it.",
    },
    {
      slug: "civil-litigation",
      title: "Civil Litigation",
      icon: "landmark",
      text: "Handling disputes between individuals or organizations with professionalism and dedication to achieve favorable outcomes.",
    },
    {
      slug: "antenuptial-agreements",
      title: "Antenuptial Agreements",
      icon: "rings",
      text: "Drafting and reviewing prenuptial agreements to protect your assets and interests before marriage.",
    },
    {
      slug: "maintenance",
      title: "Maintenance",
      icon: "users",
      text: "Assisting with the negotiation and enforcement of maintenance agreements to ensure fair financial support post-divorce.",
    },
    {
      slug: "divorce",
      title: "Divorce",
      icon: "split",
      text: "Contested or Uncontested. Whether you and your spouse agree on the terms or need assistance resolving disputes, we guide you through every step.",
    },
    {
      slug: "third-party-claims",
      title: "Third Party Claims",
      icon: "shield",
      text: "Representing clients in claims against third parties for compensation due to injury or loss.",
    },
    {
      slug: "expungement-of-criminal-records",
      title: "Expungement of Criminal Records",
      icon: "eraser",
      text: "Helping clients clear their criminal records to move forward with a clean slate.",
    },
    {
      slug: "property",
      title: "Property",
      icon: "home",
      text: "Let us list and sell your property. Your one stop shop.",
    },
    {
      slug: "firearm-licenses",
      title: "Firearm Licenses",
      icon: "badge",
      text: "We take the hassle out of firearm license renewals and applications.",
      link: { label: "Visit Son Of A Gun", href: "https://sonofagun.co.za" },
    },
  ],

  /** Questions answered only with facts from the current website. */
  faqs: [
    {
      q: "Can you help if someone was arrested after hours?",
      a: "Yes. We offer 24 hour bail applications — round-the-clock assistance to secure bail promptly and efficiently, anytime you need it. Call 082 375 2708.",
    },
    {
      q: "Can you help me clear my criminal record?",
      a: "Yes. We help clients with the expungement of criminal records so they can move forward with a clean slate.",
    },
    {
      q: "Do you handle contested and uncontested divorces?",
      a: "Both. Whether you and your spouse agree on the terms or need assistance resolving disputes, we guide you through every step.",
    },
    {
      q: "We are getting married. Do we need an antenuptial agreement?",
      a: "We draft and review antenuptial agreements to protect your assets and interests before marriage. Call us to talk through your situation.",
    },
    {
      q: "Can you sell my property?",
      a: "Yes. Let us list and sell your property — your one stop shop.",
    },
    {
      q: "Do you help with firearm licences?",
      a: "Firearm license renewals and applications are handled through Son Of A Gun. Visit sonofagun.co.za for more information.",
    },
  ],
} as const;

export type Service = (typeof site.services)[number];

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.contact.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

/*
 * TODO list for the owner (nothing below is shown on the site until filled in):
 * - Office hours (contact.hours above).
 * - A photo of Alec Fourie and/or the office, to replace the logo card on the home page.
 * - Confirm who the POPIA Information Officer is (privacy policy currently names the firm and info@ email).
 */
