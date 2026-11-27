export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  details: string[];
}

export interface StudioPrinciple {
  index: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    summary:
      "We audit your goals, constraints, users, and technical landscape before writing a single line of code.",
    details: [
      "Stakeholder alignment & problem framing",
      "Scope definition & technical architecture plan",
      "Information architecture & core user journeys",
    ],
  },
  {
    step: "02",
    title: "Design",
    summary:
      "We establish an editorial visual direction, typography hierarchy, and interactive component system.",
    details: [
      "Design tokens, grid rhythm & typographic scale",
      "Responsive desktop, tablet & mobile layouts",
      "Interactive prototypes & motion choreography",
    ],
  },
  {
    step: "03",
    title: "Develop",
    summary:
      "We engineer clean, modular TypeScript and Next.js codebases with strict validation and accessibility.",
    details: [
      "Component-driven frontend & API development",
      "Server-side validation, security & SEO metadata",
      "Performance tuning & cross-device QA",
    ],
  },
  {
    step: "04",
    title: "Launch",
    summary:
      "We ship to production with confidence, verify real-world behaviour, and hand over a maintainable system.",
    details: [
      "Production build verification & deployment checks",
      "Accessibility, keyboard & mobile responsiveness pass",
      "Documentation & post-launch iteration support",
    ],
  },
];

export const studioPrinciples: StudioPrinciple[] = [
  {
    index: "01",
    title: "Senior Execution, Direct Access",
    description:
      "You work directly with the designers and engineers building your product—no account-manager telephone game or bloated layers.",
  },
  {
    index: "02",
    title: "Editorial Craft Meets Systems Engineering",
    description:
      "Visual polish and technical rigour are treated as one discipline. Clean typography means little without fast, reliable code underneath.",
  },
  {
    index: "03",
    title: "Honest Scope, Zero Fluff",
    description:
      "We recommend what actually solves the problem—saying no to unnecessary complexity, gimmicky AI wrappers, or fragile dependencies.",
  },
  {
    index: "04",
    title: "Built to Outlast Launch Day",
    description:
      "Every project ships with centralized configuration, typed data models, and modular components so your team can iterate without friction.",
  },
];
