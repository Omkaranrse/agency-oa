import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { processSteps, studioPrinciples } from "@/data/studio";
import { PageTransition, Reveal } from "@/components/motion/Reveal";
import { AgencyHero } from "@/components/agency/AgencyHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { EditorialGridOverlay } from "@/components/ui/EditorialGridOverlay";

export const metadata: Metadata = {
  title: "Agency",
  description: `About ${siteConfig.name} — an independent digital development studio building websites, custom software, and AI products.`,
};

export default function AgencyPage() {
  return (
    <PageTransition>
      <AgencyHero />

      <section className="relative overflow-hidden border-b border-border-subtle bg-bg-primary">
        <EditorialGridOverlay tone="dark" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                02 / Operating Model
              </p>
            </div>
            <div className="space-y-6 text-base leading-relaxed text-text-secondary lg:col-span-8">
              <h2 className="font-display-tight text-3xl font-medium leading-[1.12] text-text-primary sm:text-4xl">
                An independent studio uniting interface craft with durable
                systems engineering.
              </h2>
              <p>
                {siteConfig.name} was founded around a simple observation: most
                agencies split design and engineering into disconnected silos,
                resulting in beautiful mockups that degrade during
                implementation—or fast prototypes that lack visual authority.
              </p>
              <p>
                We bridge both disciplines in one tight-knit studio. We also
                build and ship our own software initiatives—including Attendiphi,
                DataMind AI, and Public Money India—keeping our engineering
                sharp on real-world constraints.
              </p>
              <div className="pt-2">
                <ButtonLink href="/work" variant="secondary">
                  Explore Our Work
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-border-subtle bg-bg-secondary">
        <EditorialGridOverlay tone="dark" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              03 / Principles
            </p>
            <h2 className="mt-3 font-display-tight text-3xl font-medium text-text-primary sm:text-5xl">
              How we work with partners.
            </h2>
          </Reveal>

          <div className="mt-12 divide-y divide-border-subtle border-b border-border-subtle">
            {studioPrinciples.map((p) => (
              <div
                key={p.index}
                className="grid gap-4 py-8 lg:grid-cols-12 lg:items-baseline"
              >
                <span className="font-mono text-xs text-accent lg:col-span-2">
                  {p.index}
                </span>
                <h3 className="font-display-tight text-xl font-medium text-text-primary sm:text-2xl lg:col-span-4">
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary sm:text-base lg:col-span-6">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-border-subtle bg-bg-primary">
        <EditorialGridOverlay tone="dark" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            04 / Delivery Cadence
          </p>
          <h2 className="mt-3 font-display-tight text-3xl font-medium text-text-primary sm:text-5xl">
            Discover, Design, Develop, Launch.
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="space-y-3 border-t border-border-subtle pt-6"
              >
                <span className="font-mono text-xs text-accent">
                  Phase {step.step}
                </span>
                <h3 className="font-display-tight text-2xl font-medium text-text-primary">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {step.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </PageTransition>
  );
}
