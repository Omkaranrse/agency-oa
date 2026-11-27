import { studioPrinciples } from "@/data/studio";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EditorialGridOverlay } from "@/components/ui/EditorialGridOverlay";

export function PrinciplesSection() {
  return (
    <section className="relative overflow-hidden border-b border-border-subtle bg-bg-secondary">
      <EditorialGridOverlay tone="dark" />
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <Reveal>
          <SectionHeader
            index="05"
            label="Why Work With Us"
            title="Built on technical rigour and creative accountability."
          />
        </Reveal>

        <div className="mt-12 divide-y divide-border-subtle border-b border-border-subtle">
          {studioPrinciples.map((principle, idx) => (
            <Reveal key={principle.index} delay={idx * 0.05}>
              <div className="grid gap-4 py-8 lg:grid-cols-12 lg:items-baseline">
                <div className="font-mono text-xs uppercase tracking-[0.18em] text-accent lg:col-span-2">
                  {principle.index}
                </div>
                <h3 className="font-display-tight text-xl font-medium text-text-primary sm:text-2xl lg:col-span-4">
                  {principle.title}
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary sm:text-base lg:col-span-6">
                  {principle.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
