import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { PageTransition, Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { EditorialGridOverlay } from "@/components/ui/EditorialGridOverlay";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Websites & Digital Experiences, Custom Software & Applications, AI & Business Automation, and Product Design & MVP Development.",
};

function InlineThumb({ src, alt }: { src: string; alt: string }) {
  return (
    <span className="relative mx-1.5 inline-block h-[0.78em] w-[1.48em] translate-y-[-0.06em] overflow-hidden rounded-lg border border-[#0D0D0D]/15 align-middle shadow-sm sm:mx-2.5">
      <Image src={src} alt={alt} fill sizes="140px" className="object-cover" />
    </span>
  );
}

export default function ServicesPage() {
  return (
    <PageTransition>
      {/* Cream Paper Gallery Opening inspired by Ardor Services composition */}
      <section className="relative overflow-hidden border-b border-[#0D0D0D]/15 bg-[#F3EEE6] text-[#0D0D0D]">
        <EditorialGridOverlay tone="light" />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-28 pb-16 sm:px-8 sm:pt-36 sm:pb-24 lg:px-12">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.18em] text-[#A83B1B]">
            01 / Studio Capabilities
          </p>

          <h1 className="font-display-tight text-[clamp(2.5rem,6.4vw,6.15rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#0D0D0D]">
            Websites,
            <InlineThumb
              src="/images/work-public-money.jpg"
              alt="Civic editorial web platform monolith"
            />
            software,
            <InlineThumb
              src="/images/work-attendiphi.jpg"
              alt="Custom attendance software laser grid"
            />
            AI
            <InlineThumb
              src="/images/work-datamind.jpg"
              alt="AI synthesis smoked glass sculpture"
            />
            and
            <InlineThumb
              src="/images/hero-editorial.jpg"
              alt="Editorial product monolith"
            />
            products<span className="text-[#F15A24]">.</span>
          </h1>

          {/* Two-column editorial overview: Ledger left + Craft image right */}
          <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:items-end">
            <div className="space-y-10 lg:col-span-5">
              <p className="max-w-md text-sm leading-relaxed text-[#0D0D0D]/75 sm:text-base">
                Four disciplines, one senior studio team. Strategy, interface
                design, full-stack development and practical AI workflows sit at
                the same table from day one—eliminating scope drift and handoff
                friction.
              </p>

              <ul className="divide-y divide-[#0D0D0D]/12 border-y border-[#0D0D0D]/15">
                {services.map((service) => (
                  <li key={service.id}>
                    <a
                      href={`#${service.id}`}
                      className="group flex items-baseline justify-between gap-4 py-3.5 text-sm transition-colors hover:text-[#F15A24]"
                    >
                      <span className="font-medium text-[#0D0D0D] transition-colors group-hover:text-[#F15A24]">
                        {service.title}
                      </span>
                      <span className="flex shrink-0 items-center gap-3 font-mono text-[11px] text-[#0D0D0D]/55">
                        <span>0{service.deliverables.length} deliverables</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-[#0D0D0D]/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F15A24]"
                          aria-hidden="true"
                        />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="relative overflow-hidden border border-[#0D0D0D]/15 bg-[#E6DFD3]">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/images/services-craft.jpg"
                    alt="Designers and engineers assembling large architectural blueprint on brick studio wall"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-[#0D0D0D]/12 bg-[#F3EEE6] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#0D0D0D]/70">
                  <span>Full-Cycle Execution · {siteConfig.name}</span>
                  <span className="text-[#F15A24]">Discover → Launch</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark detailed discipline breakdowns */}
      <section className="relative overflow-hidden border-b border-border-subtle bg-bg-primary">
        <EditorialGridOverlay tone="dark" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <div className="mb-14 max-w-3xl space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              02 / Detailed Specifications
            </p>
            <h2 className="font-display-tight text-3xl font-medium leading-[1.04] text-text-primary sm:text-5xl">
              Scope, deliverables &amp; technical focus.
            </h2>
          </div>

          <div className="space-y-12">
            {services.map((service) => (
              <Reveal key={service.id}>
                <section
                  id={service.id}
                  className="scroll-mt-24 border border-border-subtle bg-bg-secondary p-7 sm:p-12"
                >
                  <div className="grid gap-10 lg:grid-cols-12">
                    <div className="space-y-5 lg:col-span-5">
                      <span className="block font-mono text-xs uppercase tracking-[0.18em] text-accent">
                        {service.index} / Service Category
                      </span>
                      <h3 className="font-display-tight text-3xl font-medium text-text-primary sm:text-4xl">
                        {service.title}
                      </h3>
                      <p className="text-base font-medium text-text-primary">
                        {service.headline}
                      </p>
                      <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                        {service.description}
                      </p>
                      <div className="pt-2">
                        <ButtonLink href="/contact" variant="primary">
                          {service.ctaLabel}
                        </ButtonLink>
                      </div>
                    </div>

                    <div className="grid gap-8 border-t border-border-subtle pt-8 sm:grid-cols-2 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                      <div className="space-y-4">
                        <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                          Key Deliverables
                        </h4>
                        <ul className="space-y-3 text-sm text-text-secondary">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 h-1 w-1 shrink-0 bg-accent"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-4">
                        <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                          Ideal Use Cases
                        </h4>
                        <ul className="space-y-3 text-sm text-text-secondary">
                          {service.useCases.map((useCase) => (
                            <li key={useCase} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 h-1 w-1 shrink-0 bg-text-secondary"
                                aria-hidden="true"
                              />
                              <span>{useCase}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </section>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCtaSection />
    </PageTransition>
  );
}
