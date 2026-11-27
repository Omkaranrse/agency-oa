import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { journalEntries } from "@/data/journal";
import { PageTransition, Reveal } from "@/components/motion/Reveal";
import { JournalHero } from "@/components/journal/JournalHero";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { EditorialGridOverlay } from "@/components/ui/EditorialGridOverlay";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Notes on editorial design systems, AI engineering, and product architecture.",
};

export default function JournalPage() {
  return (
    <PageTransition>
      <JournalHero entries={journalEntries} />

      <section className="relative overflow-hidden border-b border-border-subtle bg-bg-primary">
        <EditorialGridOverlay tone="dark" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              02 / Complete Archive
            </p>
            <h2 className="font-display-tight text-3xl font-medium leading-[1.04] text-text-primary sm:text-5xl">
              Field notes on design &amp; engineering.
            </h2>
          </div>

          <div className="mt-14 divide-y divide-border-subtle border-y border-border-subtle">
            {journalEntries.map((entry, idx) => (
              <Reveal key={entry.slug} delay={idx * 0.05}>
                <article className="group py-10">
                  <Link
                    href={`/journal/${entry.slug}`}
                    className="grid gap-6 lg:grid-cols-12 lg:items-baseline"
                  >
                    <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.16em] text-text-secondary lg:col-span-3">
                      <span className="text-accent">{entry.category}</span>
                      <span>·</span>
                      <time dateTime={entry.date}>{entry.date}</time>
                    </div>

                    <div className="space-y-3 lg:col-span-7">
                      <h3 className="font-display-tight text-2xl font-medium text-text-primary transition-colors group-hover:text-accent sm:text-3xl">
                        {entry.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                        {entry.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em] text-text-secondary lg:col-span-2 lg:justify-end lg:gap-3">
                      <span>{entry.readTime}</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-text-primary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </PageTransition>
  );
}
