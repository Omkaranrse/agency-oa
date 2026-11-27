import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { PageTransition } from "@/components/motion/Reveal";
import { WorkHero } from "@/components/work/WorkHero";
import { WorkGrid } from "@/components/work/WorkGrid";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { EditorialGridOverlay } from "@/components/ui/EditorialGridOverlay";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected platforms, custom software, and AI products engineered by STUDIO.",
};

export default function WorkPage() {
  return (
    <PageTransition>
      <WorkHero projects={projects} />

      <section className="relative overflow-hidden border-b border-border-subtle bg-bg-primary">
        <EditorialGridOverlay tone="dark" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              02 / Case Study Index
            </p>
            <h2 className="font-display-tight text-3xl font-medium leading-[1.04] text-text-primary sm:text-5xl">
              Detailed architecture &amp; shipped outcomes.
            </h2>
            <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
              Self-initiated products are explicitly labeled apart from
              commissioned client work.
            </p>
          </div>

          <div className="mt-14">
            <WorkGrid projects={projects} />
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </PageTransition>
  );
}
