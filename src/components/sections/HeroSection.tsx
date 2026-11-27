"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { EditorialGridOverlay } from "@/components/ui/EditorialGridOverlay";
import { CircularStamp } from "@/components/ui/CircularStamp";

const AuraBackground = dynamic(
  () => import("@/components/effects/AuraBackground"),
  { ssr: false }
);

const StarsfieldBackground = dynamic(
  () => import("@/components/effects/StarsfieldBackground"),
  { ssr: false }
);

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -44]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.82], [1, 0.18]);

  const spotlightProject = projects[0];

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] overflow-hidden border-b border-border-subtle bg-[#7C0D03]"
    >
      {/* Full-bleed color-graded studio portrait matching radiant crimson-to-orange scheme */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <motion.div
          style={prefersReduced ? undefined : { scale: mediaScale, y: mediaY }}
          className="relative h-full w-full"
        >
          <Image
            src="/images/hero-portrait.jpg"
            alt="Editorial studio side-profile portrait in black turtleneck illuminated by crimson-orange halo"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>

        {/* Subtle breathing Aura motion tuned cleanly into the fiery crimson-orange cyclorama */}
        <div className="absolute inset-0 opacity-30 mix-blend-soft-light">
          <AuraBackground
            appearance={{
              shaderStyle: "flame",
              scale: 2.0,
              distortion: 0.9,
              speed: 0.38,
              intensity: 1.9,
              detail: 3,
            }}
            colors={{
              color1: "#6A0802",
              color2: "#B81C04",
              color3: "#F15A24",
              color4: "#FF8A14",
            }}
          />
        </div>

        {/* Fine spatial particle shimmer in screen blend (zero dark wash) */}
        <div className="absolute inset-0 opacity-35 mix-blend-screen">
          <StarsfieldBackground
            starCount={160}
            speed={0.11}
            spread={2.0}
            focal={0.7}
            twinkle={0.4}
            trail={0.45}
            starSize={1.35}
            galaxyMode={true}
            followCursor={true}
            randomColors={true}
            bgColor="#000000"
            starColor="#F3EEE6"
            color1="#FF8A14"
            color2="#F15A24"
            color3="#F3EEE6"
            color4="#FFB26B"
          />
        </div>

        {/* Subtle corner depth vignette only — keeps bright crimson-orange cyclorama vibrant */}
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_95%_85%_at_50%_46%,transparent_48%,rgba(54,4,2,0.52)_100%)]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-bg-primary/80"
          aria-hidden="true"
        />
      </div>

      {/* Subtle architectural column grid lines across viewport */}
      <EditorialGridOverlay tone="dark" />

      {/* Main full-viewport hero composition */}
      <motion.div
        style={prefersReduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-between px-5 pt-24 pb-8 sm:px-8 sm:pt-28 sm:pb-10 lg:px-12"
      >
        {/* Top Row: Clean borderless capability ledger (left) + Monumental stacked headline (right) */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Top-left numbered services directory (clean unboxed Ardor style) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <ul className="max-w-[270px] space-y-2 text-xs sm:text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="group flex items-baseline justify-between gap-4 py-1 text-[#F3EEE6]/90 transition-colors hover:text-white"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-[10px] text-[#F3EEE6]/60 transition-colors group-hover:text-white">
                        {service.index}
                      </span>
                      <span className="font-medium tracking-tight">
                        {service.shortTitle}
                      </span>
                    </span>
                    <span className="font-mono text-[10px] text-[#F3EEE6]/60 transition-colors group-hover:text-white">
                      0{service.deliverables.length}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right colossal stacked display headline */}
          <div className="lg:col-span-8 lg:text-right">
            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display-tight text-[clamp(3.6rem,9.2vw,8.75rem)] font-bold uppercase leading-[0.86] text-[#F3EEE6]"
            >
              <span className="block text-[#FFFFFF]">Systems</span>
              <span className="block text-[#F3EEE6]/95">Built To</span>
              <span className="block text-[#F3EEE6]/82">
                Endure<span className="text-[#F3EEE6]/70">.</span>
              </span>
            </motion.h1>
          </div>
        </div>

        {/* Lower Section: Value prop + Dark split CTA + Dual spotlight cards & circular seal */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="space-y-7 lg:col-span-6">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-md space-y-4"
            >
              <h2 className="font-display-tight text-2xl font-medium leading-[1.1] text-[#FFFFFF] sm:text-[1.75rem]">
                Products people trust, engineered with clarity.
              </h2>
              <p className="text-xs leading-relaxed text-[#F3EEE6]/85 sm:text-sm">
                {siteConfig.description}
              </p>

              {/* Ardor-inspired Obsidian Split CTA + Underlined Work Link */}
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <Link
                  href="/contact"
                  className="group inline-flex items-stretch overflow-hidden rounded-[6px] bg-[#120A07] text-xs font-medium text-[#F3EEE6] shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-all hover:bg-[#1E120D] sm:text-sm"
                >
                  <span className="flex items-center justify-center border-r border-[#F3EEE6]/12 bg-[#1D120E] px-3 text-[#F3EEE6] transition-colors group-hover:bg-[#F3EEE6] group-hover:text-[#0D0D0D]">
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="px-4 py-2.5 tracking-tight">
                    {siteConfig.cta.label}
                  </span>
                </Link>

                <Link
                  href="/work"
                  className="inline-flex items-center gap-1.5 border-b border-[#F3EEE6]/70 pb-1 text-xs font-medium text-[#F3EEE6] transition-colors hover:border-white hover:text-white sm:text-sm"
                >
                  <span>See the work</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>

            {/* Dual Bottom Spotlight Cards tuned to the crimson-orange hero */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid max-w-lg grid-cols-2 gap-3.5 pt-2"
            >
              {/* Card 1: Frosted Deep Crimson-Mahogany Glass Tile */}
              <Link
                href="/work"
                className="group flex flex-col justify-between rounded-xl border border-[#F3EEE6]/22 bg-[#3A0A04]/45 p-4 backdrop-blur-md transition-colors hover:border-[#F3EEE6]/50 hover:bg-[#3A0A04]/60"
              >
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F3EEE6]/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F3EEE6]" aria-hidden="true" />
                  <span>Active Builds</span>
                </div>
                <div className="mt-5">
                  <p className="font-display-tight text-3xl font-medium text-[#FFFFFF] sm:text-4xl">
                    0{projects.length}
                  </p>
                  <p className="mt-1.5 text-[11px] leading-snug text-[#F3EEE6]/80">
                    In-house platforms shipped across web, custom software &amp; AI.
                  </p>
                </div>
              </Link>

              {/* Card 2: Warm Cream Contrast Case Study Card */}
              {spotlightProject && (
                <Link
                  href={`/work/${spotlightProject.slug}`}
                  className="group flex flex-col justify-between rounded-xl border border-[#F3EEE6] bg-[#F3EEE6] p-4 text-[#0D0D0D] shadow-[0_12px_32px_rgba(0,0,0,0.25)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-[#0D0D0D]/15 bg-[#0D0D0D]">
                      <Image
                        src={spotlightProject.coverImage}
                        alt={spotlightProject.title}
                        fill
                        sizes="32px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold tracking-tight text-[#0D0D0D]">
                        {spotlightProject.title}
                      </p>
                      <p className="truncate font-mono text-[10px] text-[#0D0D0D]/60">
                        {spotlightProject.classification}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="font-display-tight text-3xl font-semibold text-[#D9380C] sm:text-4xl">
                      {spotlightProject.year}
                    </p>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#0D0D0D]/75">
                      {spotlightProject.tagline}
                    </p>
                  </div>
                </Link>
              )}
            </motion.div>
          </div>

          {/* Bottom-right: Circular Rotating Studio Seal & Caption */}
          <div className="hidden items-end justify-end gap-5 lg:col-span-6 lg:flex">
            <div className="text-right">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#F3EEE6]/75">
                Core Practices · 0{services.length}
              </p>
              <p className="mt-1 text-xs text-[#F3EEE6]">
                {siteConfig.availability}
              </p>
            </div>
            <CircularStamp />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
