"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { siteConfig } from "@/config/site";
import { EditorialGridOverlay } from "@/components/ui/EditorialGridOverlay";

export function AgencyHero() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const numeralX = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const numeralOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden border-b border-border-subtle bg-bg-primary"
    >
      {/* Full-bleed studio geometric monolith against warm burnt-orange halo */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <motion.div
          style={prefersReduced ? undefined : { scale: mediaScale }}
          className="relative h-full w-full"
        >
          <Image
            src="/images/agency-studio.jpg"
            alt="Obsidian brutalist architectural form illuminated against warm burnt-orange studio backdrop"
            fill
            priority
            sizes="100vw"
            className="object-cover object-right"
          />
        </motion.div>
        {/* Warm deep vignette to anchor left-side editorial typography */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-bg-primary/85 via-bg-primary/25 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg-primary to-transparent"
          aria-hidden="true"
        />
      </div>

      <EditorialGridOverlay tone="dark" />

      {/* Main viewport grid */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-col justify-between px-5 pt-24 pb-6 sm:px-8 sm:pt-28 sm:pb-8 lg:px-12">
        {/* Upper band: Statement top-left + Studio telemetry top-right */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-md space-y-4"
          >
            <h1 className="font-display-tight text-3xl font-medium leading-[1.04] text-text-primary sm:text-5xl">
              Independent practice<span className="text-accent">.</span>
            </h1>
            <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
              {siteConfig.name} was shaped around one conviction: senior design
              and engineering belong together at the same table. We ship modern
              websites, custom software, and AI systems directly with our
              partners.
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent">
              {siteConfig.name} · Design, Full-Stack &amp; AI Engineering
            </p>
          </motion.div>

          <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-text-secondary md:text-right">
            <div className="inline-flex items-center gap-2 text-text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span>{siteConfig.location}</span>
            </div>
            <p className="mt-1 text-text-secondary/80">{siteConfig.availability}</p>
          </div>
        </div>

        {/* Lower giant edge-to-edge numeral backdrop on bottom-left */}
        <motion.div
          style={
            prefersReduced
              ? undefined
              : { x: numeralX, opacity: numeralOpacity }
          }
          className="mt-12 select-none"
        >
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-accent sm:text-xs">
            01 / Active Studio Edition
          </p>
          <p className="font-display-tight text-[clamp(6.2rem,20.5vw,19.5rem)] font-bold leading-[0.8] tracking-[-0.05em] text-text-primary drop-shadow-[0_14px_40px_rgba(0,0,0,0.45)]">
            2026
          </p>
        </motion.div>
      </div>
    </section>
  );
}
