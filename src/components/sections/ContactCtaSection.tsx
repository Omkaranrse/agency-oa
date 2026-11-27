"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CircularStamp } from "@/components/ui/CircularStamp";

export function ContactCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [0.55, 1]);

  return (
    <section ref={sectionRef} className="bg-bg-primary">
      <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <motion.div
          style={prefersReduced ? undefined : { scale, opacity }}
          className="relative overflow-hidden border border-border-subtle bg-bg-secondary p-8 sm:p-14 lg:p-20"
        >
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-accent/18 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent-burnt/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="space-y-5 lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                06 / Start a Conversation
              </p>
              <h2 className="font-display-tight text-3xl font-medium leading-[1.02] text-text-primary sm:text-5xl lg:text-6xl">
                Have a product, platform, or AI system worth building properly?
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
                Share your scope, timeline, and goals. We review every enquiry
                personally and respond with a clear next step.
              </p>
            </div>

            <div className="flex flex-col items-start gap-6 lg:col-span-4 lg:items-end">
              <CircularStamp className="hidden lg:inline-flex" />
              <div className="flex flex-col items-start gap-3 lg:items-end">
                <ButtonLink href="/contact" variant="primary">
                  Start a Project
                </ButtonLink>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-mono text-xs text-text-secondary transition-colors hover:text-accent"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
