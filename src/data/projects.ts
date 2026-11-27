export type ProjectClassification =
  | "Self-Initiated"
  | "Concept"
  | "Client Commission";

export interface Project {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  classification: ProjectClassification;
  category: string;
  year: string;
  role: string;
  summary: string;
  challenge: string;
  approach: string;
  architecture: string[];
  deliverables: string[];
  techStack: string[];
  coverImage: string;
  coverAlt: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "attendiphi",
    index: "01",
    title: "Attendiphi",
    tagline: "QR check-in and attendance management platform.",
    classification: "Self-Initiated",
    category: "Custom Software & Applications",
    year: "2026",
    role: "Product Architecture, UI Engineering, Full-Stack Development",
    summary:
      "A fast, reliable attendance and event check-in platform built around cryptographic QR verification, real-time roster synchronization, and low-friction mobile scanning.",
    challenge:
      "Traditional attendance tools suffer from slow manual roll calls, fragile spreadsheets, and check-in bottlenecks at scale. Teams needed an offline-resilient, browser-first workflow without mandatory app installs.",
    approach:
      "We engineered a streamlined web platform with instant QR code generation, camera-based verification in the browser, role-based session controls, and structured CSV/JSON export pipelines.",
    architecture: [
      "Time-bounded QR token signing to prevent screenshot replay",
      "Real-time attendance state updates with optimistic UI feedback",
      "Keyboard-accessible organizer console for rapid manual overrides",
      "Clean relational schema separating organizations, cohorts, and check-in events",
    ],
    deliverables: [
      "Product Strategy & UX Flow",
      "Design System & Component Library",
      "Full-Stack Web Application",
      "QR Verification Engine & Export Tools",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Web Crypto"],
    coverImage: "/images/work-attendiphi.jpg",
    coverAlt:
      "Dark anodized geometric monoliths intersected by an orange optical laser plane representing Attendiphi check-in precision",
    featured: true,
  },
  {
    slug: "datamind-ai",
    index: "02",
    title: "DataMind AI",
    tagline: "AI-powered data analysis platform.",
    classification: "Self-Initiated",
    category: "AI & Business Automation",
    year: "2026",
    role: "AI Systems Design, Interface Architecture, Full-Stack Engineering",
    summary:
      "An analytical workspace enabling teams to upload structured datasets, ask natural-language questions, and inspect verifiable, deterministic query outputs without writing SQL.",
    challenge:
      "Many AI analytics wrappers hallucinate numbers by letting language models summarize raw rows directly. Decision-makers need verifiable computations, transparent query logic, and clear visual synthesis.",
    approach:
      "DataMind AI separates natural-language intent parsing from deterministic execution. The model translates questions into inspectable structured queries, executes them against the dataset, and renders clean charts alongside the underlying logic.",
    architecture: [
      "Schema-aware prompt orchestration with strict output validation",
      "Deterministic query execution layer decoupled from LLM inference",
      "Streaming analytical narratives paired with interactive visual tables",
      "Sandboxed dataset ingestion with column type inference",
    ],
    deliverables: [
      "AI Workflow & Guardrail Architecture",
      "Conversational Analysis Interface",
      "Interactive Data Visualization System",
      "Dataset Ingestion Pipeline",
    ],
    techStack: ["Next.js", "TypeScript", "LLM Tooling", "SQLite / Postgres", "Framer Motion"],
    coverImage: "/images/work-datamind.jpg",
    coverAlt:
      "Layered smoked-glass planes illuminated by warm amber-orange light nodes representing DataMind AI synthesis",
    featured: true,
  },
  {
    slug: "public-money-india",
    index: "03",
    title: "Public Money India",
    tagline: "Public finance information platform.",
    classification: "Self-Initiated",
    category: "Websites & Digital Experiences",
    year: "2026",
    role: "Information Architecture, Editorial Design, Web Engineering",
    summary:
      "A civic information platform designed to make public budget allocations, fiscal datasets, and institutional spending structures legible to citizens, researchers, and journalists.",
    challenge:
      "Public finance records are often buried inside dense PDFs and fragmented portal tables, making comparative exploration difficult for non-specialists.",
    approach:
      "We focused on editorial clarity, typographic hierarchy, and structured taxonomies—transforming complex fiscal categories into navigable views with source-linked citations.",
    architecture: [
      "Static-first editorial delivery for fast page loads on low-bandwidth connections",
      "Structured fiscal taxonomy with clear source attribution",
      "High-contrast accessible typography and keyboard-navigable data views",
      "Modular content pipeline for ongoing dataset updates",
    ],
    deliverables: [
      "Information Architecture & Taxonomy",
      "Editorial Visual Direction",
      "Responsive Web Platform",
      "Accessible Data Exploration Views",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Structured JSON", "App Router"],
    coverImage: "/images/work-public-money.jpg",
    coverAlt:
      "Dark basalt architectural columns paired with an amber-orange optical prism symbolizing civic transparency",
    featured: true,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}
