export const site = {
  name: "RURO",
  category: "Digital Identity Studio",
  tagline: "Your story, in one place.",
  positioning: "RURO writes, builds and looks after personal websites for founders and executives.",
  expansion: "Reputation. Uniquely. Represented. Online.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://ruro.in").replace(/\/$/, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "aaru@ruro.in",
  emailAlt: "contact.ruro@gmail.com",
  description:
    "RURO is a digital identity studio. We design, write, build and maintain personal websites for founders and executives, in India and worldwide, so people who search your name find the real you.",
};

/* ───────── Business facts only RURO can supply ─────────
   Anything left as null is simply not shown on the site, so nothing is ever implied
   that the studio has not committed to. Fill these in before launch. */
export const studio = {
  /** e.g. "From ₹4,00,000": shown in the facts line, the pricing block and the FAQ. */
  priceFrom: null as string | null,
  /** e.g. "Stewardship from ₹40,000 a month". */
  stewardshipFrom: null as string | null,
  /** e.g. "two working days": shown under the enquiry form only once you can keep it. */
  replyWithin: null as string | null,
  /** e.g. "five working days": how long a Presence Audit takes to deliver. */
  auditWithin: null as string | null,
  /** A booking page (Cal.com, Calendly…). Set NEXT_PUBLIC_BOOKING_URL to show "Book a call". */
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || null,
  /** City the studio works from, e.g. "Bengaluru". */
  city: "Chennai" as string | null,
  /** Registered company name, shown in the footer. */
  legalName: null as string | null,
  /** Typical project length, from the process timeline. */
  duration: "Up to 2 weeks",
};

/* RURO's own profiles, shown in the footer and listed in the structured data so search engines connect them to ruro.in.
   The founder's personal profile is listed on the founder's own entry (lib/seo.ts). */
export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/ruro-in" },
  { label: "Instagram", href: "https://www.instagram.com/ruro.in" },
] as const;

/* Every enquiry goes to WhatsApp, with the first message already written. There is no form and nothing is collected on the
   site: the visitor opens a chat with the studio. The number is kept in one place so it can never differ between pages. */
export const whatsapp = {
  /** International format, digits only, as wa.me expects. */
  number: "916374597047",
  display: "+91 63745 97047",
} as const;

export function waLink(message: string) {
  /* an internal address, so the number is never written into the page; /wa forwards to WhatsApp */
  return `/wa?m=${encodeURIComponent(message)}`;
}

/** The ready-made first messages. */
export const wa = {
  personal: waLink("Hi RURO, I'd like to talk about a personal website."),
  business: waLink("Hi RURO, I'd like to talk about a website for my business."),
  audit: waLink("Hi RURO, I'd like a review of my online presence."),
  general: waLink("Hi RURO, I'd like to start a conversation."),
} as const;

/* One primary and one secondary action, used everywhere. */
export const cta = {
  primary: { label: "Review my online presence", href: wa.audit },
  secondary: { label: "Start a conversation", href: wa.general },
} as const;

export const nav = [
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/sample", label: "Showcase" },
  { href: "/process", label: "Process" },
  { href: "/work", label: "Studies" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
] as const;

export const footerNav = [
  { href: "/sample", label: "Showcase" },
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/process", label: "Process" },
  { href: "/work", label: "Studies" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const legalNav = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;
