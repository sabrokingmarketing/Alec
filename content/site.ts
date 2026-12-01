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
  seoTitle: "Attorneys in Krugersdorp | 24 Hour Bail & Divorce | Alec Fourie",
  description:
    "West Rand attorneys in Krugersdorp CBD, opposite SAPS. 24 hour bail, criminal law, divorce, antenuptial agreements, property and more. Call 082 375 2708.",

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
    /**
     * Contact form delivery (free, no API key): FormSubmit.co emails every
     * enquiry to this address. The FIRST enquiry sends an activation email to
     * the inbox: open it and click "Activate Form" once. After that, all
     * enquiries arrive as normal emails.
     */
    formEndpoint: "https://formsubmit.co/ajax/info@alecfourieattorneys.co.za",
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
      // TODO: switch to "https://sonofagun.co.za" once that domain points to the new Son Of A Gun site.
      link: { label: "Visit Son Of A Gun", href: "https://gunalec.vercel.app" },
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
      a: "Firearm license renewals and applications are handled through Son Of A Gun, which also helps with competency certificates and estate firearms. Visit the Son Of A Gun website for more information.",
    },
  ],
} as const;

export type Service = (typeof site.services)[number];

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.contact.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ""}`;


/**
 * SEO wording for each service page (/services/<slug>).
 * Built only from what the firm offers; no invented claims.
 */
export const serviceSeo: Record<
  string,
  { h1: string; title: string; description: string; intro: string; image: string; imageAlt: string; faqs?: number[] }
> = {
  "criminal-law": {
    h1: "Criminal Law Attorney in Krugersdorp",
    title: "Criminal Lawyer Krugersdorp | Criminal Defence West Rand",
    description:
      "Criminal defence attorney in Krugersdorp CBD, opposite Krugersdorp SAPS. Representation in criminal cases to protect your rights and ensure a fair trial. Call 082 375 2708.",
    intro:
      "Charged with a crime or under investigation? Alec Fourie Attorneys provides defence and representation in criminal cases across the West Rand, from our office right opposite Krugersdorp SAPS.",
    image: "/images/handcuffs.jpg",
    imageAlt: "Hands in handcuffs behind a person's back",
    faqs: [0, 1],
  },
  "24-hour-bail-applications": {
    h1: "24 Hour Bail Applications in Krugersdorp",
    title: "24 Hour Bail Attorney Krugersdorp | Bail Applications West Rand",
    description:
      "Arrested? We offer 24 hour bail applications in Krugersdorp and the West Rand. Round-the-clock help to secure bail promptly and efficiently. Call 082 375 2708 now.",
    intro:
      "When someone is arrested, every hour counts. We offer round-the-clock assistance to secure bail promptly and efficiently, anytime you need it. Our office is directly opposite Krugersdorp SAPS.",
    image: "/images/handcuffs.jpg",
    imageAlt: "Hands in handcuffs behind a person's back",
    faqs: [0],
  },
  "civil-litigation": {
    h1: "Civil Litigation Attorney in Krugersdorp",
    title: "Civil Litigation Lawyer Krugersdorp | Disputes West Rand",
    description:
      "Civil litigation attorney in Krugersdorp. We handle disputes between individuals or organisations with professionalism and dedication. Call 082 375 2708.",
    intro:
      "Caught up in a dispute with a person or a business? We handle civil disputes between individuals or organisations with professionalism and dedication, working towards a favourable outcome for you.",
    image: "/images/criminal-record.jpg",
    imageAlt: "A man holding his hand to his forehead",
  },
  "antenuptial-agreements": {
    h1: "Antenuptial Agreements in Krugersdorp",
    title: "Antenuptial Agreement Krugersdorp | ANC Attorney West Rand",
    description:
      "Getting married? We draft and review antenuptial agreements (ANCs) in Krugersdorp to protect your assets and interests before marriage. Call 082 375 2708.",
    intro:
      "Getting married? Let us assist you with your antenuptial agreement. We draft and review antenuptial agreements to protect your assets and interests before you say I do.",
    image: "/images/wedding-rings.jpg",
    imageAlt: "Two wedding rings resting on a wooden surface",
    faqs: [3],
  },
  maintenance: {
    h1: "Maintenance Attorney in Krugersdorp",
    title: "Maintenance Lawyer Krugersdorp | Child & Spousal Maintenance",
    description:
      "Maintenance attorney in Krugersdorp. Help negotiating and enforcing maintenance agreements to ensure fair financial support after divorce. Call 082 375 2708.",
    intro:
      "We assist with the negotiation and enforcement of maintenance agreements, so that financial support after divorce is fair.",
    image: "/images/wedding-rings.jpg",
    imageAlt: "Two wedding rings resting on a wooden surface",
  },
  divorce: {
    h1: "Divorce Attorney in Krugersdorp",
    title: "Divorce Lawyer Krugersdorp | Contested & Uncontested Divorce",
    description:
      "Divorce attorney in Krugersdorp for contested and uncontested divorces. We guide you through every step. Call Alec Fourie Attorneys on 082 375 2708.",
    intro:
      "Contested or uncontested: whether you and your spouse agree on the terms or need assistance resolving disputes, we guide you through every step of your divorce.",
    image: "/images/wedding-rings.jpg",
    imageAlt: "Two wedding rings resting on a wooden surface",
    faqs: [2],
  },
  "third-party-claims": {
    h1: "Third Party Claims in Krugersdorp",
    title: "Third Party Claims Attorney Krugersdorp | Injury & Loss",
    description:
      "Third party claims attorney in Krugersdorp. We represent clients in claims against third parties for compensation due to injury or loss. Call 082 375 2708.",
    intro:
      "Injured or suffered a loss because of someone else? We represent clients in claims against third parties for compensation due to injury or loss.",
    image: "/images/criminal-record.jpg",
    imageAlt: "A man holding his hand to his forehead",
  },
  "expungement-of-criminal-records": {
    h1: "Expungement of Criminal Records in Krugersdorp",
    title: "Criminal Record Expungement Krugersdorp | Clear Your Name",
    description:
      "Have a criminal record? We help clients in Krugersdorp and the West Rand clear their criminal records and move forward with a clean slate. Call 082 375 2708.",
    intro:
      "A criminal record can follow you for years. We can help you clear your name, so you can move forward with a clean slate.",
    image: "/images/criminal-record.jpg",
    imageAlt: "A man holding his hand to his forehead",
    faqs: [1],
  },
  property: {
    h1: "Sell Your Property in Krugersdorp",
    title: "Sell Your Property Krugersdorp | One Stop Shop | Alec Fourie",
    description:
      "Selling your property in Krugersdorp or the West Rand? Let us list and sell your property. Your one stop shop. Call Alec Fourie Attorneys on 082 375 2708.",
    intro: "Selling your property? Let us list and sell your property. Your one stop shop.",
    image: "/images/property-for-sale.jpg",
    imageAlt: "A modern house with a red For Sale sign in the garden",
    faqs: [4],
  },
  "firearm-licenses": {
    h1: "Firearm Licence Applications and Renewals",
    title: "Firearm Licence Renewals & Applications Krugersdorp",
    description:
      "We take the hassle out of firearm licence renewals and applications, through Son Of A Gun. Based in Krugersdorp CBD. Call 082 375 2708.",
    intro:
      "We take the hassle out of firearm license renewals and applications. Visit Son Of A Gun for more information.",
    image: "",
    imageAlt: "",
    faqs: [5],
  },
};

/** Map coordinates of the office, from the firm's own Google Maps pin */
export const geo = { latitude: -26.100133, longitude: 27.763517 };

/*
 * TODO list for the owner (nothing below is shown on the site until filled in):
 * - Office hours (contact.hours above).
 * - A photo of Alec Fourie and/or the office, to replace the logo card on the home page.
 * - Confirm who the POPIA Information Officer is (privacy policy currently names the firm and info@ email).
 */
