export interface JournalEntry {
  slug: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  body: string[];
}

export const journalEntries: JournalEntry[] = [
  {
    slug: "editorial-restraint-in-digital-products",
    date: "2026-11-12",
    category: "Design Systems",
    title: "Why Editorial Restraint Outperforms Visual Noise",
    excerpt:
      "How disciplined typography, thin structural dividers, and intentional negative space create stronger brand authority than decorative gradients.",
    readTime: "4 min read",
    body: [
      "Most modern software websites look interchangeable because they optimize for surface decoration rather than hierarchy. When every card glows, floats, and competes for attention, nothing reads as important.",
      "Editorial design borrows from print: a strict typographic scale, generous margins, and hairline rules that organize information without shouting. Accent colour is treated as a precision instrument—used to signal action, state, and focus rather than to fill every surface.",
      "In our studio work, we pair oversized display headlines with calm, legible body copy and monospaced technical metadata. The result feels composed, confident, and immediately scannable across desktop and mobile.",
    ],
  },
  {
    slug: "deterministic-boundaries-for-ai-products",
    date: "2026-10-28",
    category: "AI Engineering",
    title: "Designing Deterministic Boundaries Around Language Models",
    excerpt:
      "Lessons from building DataMind AI: separating natural-language intent from verifiable computation so users can trust every output.",
    readTime: "5 min read",
    body: [
      "Language models excel at interpreting ambiguous human intent, but they should never be asked to perform mental arithmetic on raw business datasets. When an AI product blurs generation with computation, trust erodes the moment a single number is wrong.",
      "The architectural fix is straightforward: treat the model as a structured translator, not a calculator. Have it emit inspectable queries or tool calls, validate those against a strict schema, and execute them in deterministic code.",
      "When users can see both the answer and the exact query that produced it, AI shifts from a novelty into a dependable operational tool.",
    ],
  },
  {
    slug: "building-for-low-friction-check-ins",
    date: "2026-10-09",
    category: "Product Architecture",
    title: "Zero-Install Check-In Flows in the Browser",
    excerpt:
      "Architectural notes on Attendiphi—using web-native camera APIs, signed tokens, and optimistic UI to eliminate event bottlenecks.",
    readTime: "4 min read",
    body: [
      "Forcing attendees or organizers to download a native app just to verify a ticket or mark attendance introduces friction at the worst possible moment: right at the door.",
      "Modern browsers provide reliable camera access, cryptographic primitives, and responsive layouts capable of handling high-throughput check-ins on standard phones.",
      "By keeping the verification loop lightweight and pairing it with keyboard-first manual fallbacks, web applications can match native speed without distribution overhead.",
    ],
  },
];

export function getJournalEntryBySlug(slug: string): JournalEntry | undefined {
  return journalEntries.find((entry) => entry.slug === slug);
}
