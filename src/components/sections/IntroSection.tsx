"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EditorialGridOverlay } from "@/components/ui/EditorialGridOverlay";

export function IntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const depthY = useTransform(scrollYProgress, [0, 1], [32, -32]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-border-subtle bg-bg-secondary"
    >
      <EditorialGridOverlay tone="dark" />
      <div
        className="pointer-events-none absolute top-0 left-1/4 h-px w-1/2 bg-gradient-to-r from-transparent via-accent/50 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <Reveal>
          <motion.div
            style={prefersReduced ? undefined : { y: depthY }}
            className="grid gap-12 lg:grid-cols-12"
          >
            <div className="space-y-3 lg:col-span-4">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]">
                <span className="text-accent">01</span>
                <span className="h-px w-6 bg-border-subtle" aria-hidden="true" />
                <span className="text-text-secondary">The Studio</span>
              </div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-secondary/70">
                {siteConfig.location}
              </p>
            </div>

            <div className="space-y-9 lg:col-span-8">
              <h2 className="font-display-tight text-3xl font-medium leading-[1.12] text-text-primary sm:text-4xl lg:text-[2.95rem]">
                {siteConfig.name} pairs senior product design with full-stack and
                AI engineering—turning complex ideas into fast, legible, and
                durable digital products.
              </h2>

              <div className="grid gap-8 border-t border-border-subtle pt-8 text-sm leading-relaxed text-text-secondary sm:grid-cols-2 sm:text-base">
                <p>
                  We operate as a focused, independent practice. Instead of
                  handing work down through layers of junior staff, the people
                  shaping your architecture and interface are the ones writing
                  the code.
                </p>
                <p>
                  Whether launching a flagship website, a custom operational
                  platform, or a deterministic AI workflow, we prioritize clarity,
                  measurable craftsmanship, and zero unnecessary bloat.
                </p>
              </div>

              <div>
                <ButtonLink href="/agency" variant="ghost">
                  More about the studio
                </ButtonLink>
              </div>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
