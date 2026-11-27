"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { processSteps } from "@/data/studio";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EditorialGridOverlay } from "@/components/ui/EditorialGridOverlay";

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 78%", "end 62%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-border-subtle bg-bg-primary"
    >
      <EditorialGridOverlay tone="dark" />
      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <Reveal>
          <SectionHeader
            index="04"
            label="Process"
            title="A deliberate path from thesis to production."
            description="Every engagement follows four transparent stages designed to eliminate guesswork and ship durable work."
          />
        </Reveal>

        {/* Scroll-linked animated progress line */}
        <div
          className="relative mt-14 h-px w-full bg-border-subtle"
          aria-hidden="true"
        >
          <motion.div
            style={
              prefersReduced
                ? { scaleX: 1 }
                : { scaleX: smoothProgress, transformOrigin: "left" }
            }
            className="h-full w-full bg-gradient-to-r from-accent via-accent to-accent-burnt"
          />
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.08}>
              <div className="flex h-full flex-col justify-between pt-2">
                <div className="space-y-4">
                  <span className="block font-mono text-xs uppercase tracking-[0.18em] text-accent">
                    Phase {item.step}
                  </span>
                  <h3 className="font-display-tight text-2xl font-medium text-text-primary sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    {item.summary}
                  </p>
                </div>

                <ul className="mt-8 space-y-2 border-t border-border-subtle pt-4 font-mono text-xs text-text-secondary">
                  {item.details.map((detail) => (
                    <li key={detail} className="leading-relaxed">
                      — {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
