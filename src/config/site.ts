export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const siteConfig = {
  /**
   * Central agency name — update here to rebrand the entire site.
   */
  name: "STUDIO",
  legalName: "STUDIO Digital Development",
  tagline: "Digital Development & AI Product Studio",
  description:
    "An independent digital development studio helping ambitious businesses build modern websites, custom software, AI-powered products and digital experiences.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  location: "Remote-First / Worldwide",
  availability: "Accepting new commissions for Q1–Q2",
  email: "hello@studio-example.com",
  nav: [
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "Agency", href: "/agency" },
    { label: "Journal", href: "/journal" },
  ] satisfies NavItem[],
  cta: {
    label: "Start a Project",
    href: "/contact",
  },
  footer: {
    legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ] satisfies NavItem[],
    socials: [
      { label: "GitHub", href: "https://github.com" },
      { label: "X / Twitter", href: "https://x.com" },
      { label: "LinkedIn", href: "https://linkedin.com" },
    ] satisfies SocialLink[],
  },
  seo: {
    titleTemplate: "%s — STUDIO",
    defaultTitle: "STUDIO — Independent Digital Development & AI Product Studio",
    keywords: [
      "digital development studio",
      "custom software development",
      "AI product engineering",
      "web design and engineering",
      "MVP development",
      "Next.js agency",
    ],
  },
} as const;
