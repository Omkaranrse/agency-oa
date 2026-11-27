export interface ServiceCategory {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  headline: string;
  description: string;
  deliverables: string[];
  useCases: string[];
  ctaLabel: string;
}

export const services: ServiceCategory[] = [
  {
    id: "websites-digital-experiences",
    index: "01",
    title: "Websites & Digital Experiences",
    shortTitle: "Websites & Experiences",
    headline: "Editorial flagships engineered for speed, clarity, and conversion.",
    description:
      "We design and build bespoke marketing websites, interactive product showcases, and content platforms. Every layout is crafted from first principles—pairing disciplined typography and restrained motion with modern Next.js performance.",
    deliverables: [
      "Brand-aligned digital art direction & design systems",
      "Responsive Next.js & TypeScript web architecture",
      "Framer Motion editorial interactions & micro-animations",
      "Technical SEO, Open Graph & Core Web Vitals optimization",
      "Structured CMS or headless content integration",
    ],
    useCases: [
      "Company flagship websites & rebrands",
      "Interactive product launch microsites",
      "Editorial publications & research portals",
      "High-converting B2B service platforms",
    ],
    ctaLabel: "Discuss a Website",
  },
  {
    id: "custom-software-applications",
    index: "02",
    title: "Custom Software & Applications",
    shortTitle: "Custom Software",
    headline: "Reliable web applications tailored to how your business actually operates.",
    description:
      "Off-the-shelf tools force compromises. We architect and ship custom full-stack web applications, internal operational consoles, and customer-facing portals built for maintainability, security, and long-term scale.",
    deliverables: [
      "Full-stack application architecture & API design",
      "Database modeling, authentication & role-based access",
      "Responsive, keyboard-accessible application interfaces",
      "Third-party payment, webhook & SaaS integrations",
      "Automated validation, error handling & deployment setup",
    ],
    useCases: [
      "Operational dashboards & internal tooling",
      "Client portals & booking/check-in platforms",
      "Multi-tenant SaaS web applications",
      "Data-rich reporting & workflow systems",
    ],
    ctaLabel: "Scope Custom Software",
  },
  {
    id: "ai-business-automation",
    index: "03",
    title: "AI & Business Automation",
    shortTitle: "AI & Automation",
    headline: "Practical AI systems grounded in deterministic logic and real workflows.",
    description:
      "We move past fragile AI demos to build production-ready intelligence layers—connecting language models, structured data pipelines, and human-in-the-loop controls to automate repetitive analysis and operations.",
    deliverables: [
      "LLM workflow architecture & structured output pipelines",
      "Retrieval-augmented knowledge & document search systems",
      "Natural-language-to-query analytical interfaces",
      "Automated triage, summarization & webhook orchestration",
      "Guardrails, fallback handling & evaluation harnesses",
    ],
    useCases: [
      "AI-assisted data exploration & reporting",
      "Internal knowledge & document synthesis",
      "Automated lead qualification & intake routing",
      "Domain-specific copilot interfaces",
    ],
    ctaLabel: "Explore AI Systems",
  },
  {
    id: "product-design-mvp",
    index: "04",
    title: "Product Design & MVP Development",
    shortTitle: "Product & MVP",
    headline: "From raw concept to a shippable, user-ready first version—without bloat.",
    description:
      "For founders and product teams launching something new, we compress the path from thesis to working software. We define the core user loop, design a cohesive interface, and build a clean codebase ready to evolve.",
    deliverables: [
      "Product scoping, user flows & technical feasibility",
      "High-fidelity UI design & reusable component tokens",
      "Rapid full-stack MVP implementation",
      "Production deployment & telemetry instrumentation",
      "Clean documentation for future engineering teams",
    ],
    useCases: [
      "Zero-to-one startup product launches",
      "New venture validation & working prototypes",
      "Legacy product modernization & UX overhauls",
      "Self-contained SaaS & civic-tech initiatives",
    ],
    ctaLabel: "Launch an MVP",
  },
];
