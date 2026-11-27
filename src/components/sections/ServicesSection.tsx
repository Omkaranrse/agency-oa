"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EditorialGridOverlay } from "@/components/ui/EditorialGridOverlay";

export function ServicesSection() {
  return (
    <section className="relative overflow-hidden border-b border-border-subtle bg-bg-secondary">
      <EditorialGridOverlay tone="dark" />
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <Reveal>
          <SectionHeader
            index="03"
            label="Capabilities"
            title="Four focused disciplines, delivered end-to-end."
            description="From brand-defining websites to custom software and practical AI automation."
            action={
              <ButtonLink href="/services" variant="secondary">
                Explore Services
              </ButtonLink>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-px border border-border-subtle bg-border-subtle md:grid-cols-2">
          {services.map((service, idx) => (
            <Reveal
              key={service.id}
              delay={idx * 0.08}
              y={24}
              className="group relative bg-bg-secondary"
            >
              <div
                className="pointer-events-none absolute top-0 right-0 left-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
                aria-hidden="true"
              />
              <div className="flex h-full flex-col justify-between p-7 sm:p-10">
                <div className="space-y-6">
                  <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em]">
                    <span className="text-accent">{service.index}</span>
                    <span className="text-text-secondary">
                      0{service.deliverables.length} Deliverables
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-display-tight text-2xl font-medium text-text-primary transition-colors group-hover:text-accent sm:text-3xl">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                      {service.description}
                    </p>
                  </div>

                  <ul className="space-y-2 border-t border-border-subtle pt-5 text-sm text-text-secondary">
                    {service.deliverables.slice(0, 3).map((item) => (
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

                <div className="mt-8 pt-4">
                  <Link
                    href={`/services#${service.id}`}
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-text-primary transition-colors group-hover:text-accent"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
