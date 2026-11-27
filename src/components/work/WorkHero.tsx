"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/data/projects";
import { EditorialGridOverlay } from "@/components/ui/EditorialGridOverlay";

interface WorkHeroProps {
  projects: Project[];
}

export function WorkHero({ projects }: WorkHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeProject = projects[activeIndex] ?? projects[0];

  // Repeat project entries for seamless horizontal ticker at bottom
  const tickerItems = [...projects, ...projects];

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden border-b border-border-subtle bg-bg-primary">
      {/* Full-bleed crossfading key visual */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <AnimatePresence mode="sync">
          {activeProject && (
            <motion.div
              key={activeProject.slug}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={activeProject.coverImage}
                alt={activeProject.coverAlt}
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Burnt-orange atmospheric wash + deep dark contrast gradient */}
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_55%_40%,rgba(241,90,36,0.22),rgba(13,13,13,0.78))]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/25 to-bg-primary/50"
          aria-hidden="true"
        />
      </div>

      <EditorialGridOverlay tone="dark" />

      {/* Upper metadata corners */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 pt-24 font-mono text-[11px] uppercase tracking-[0.16em] sm:px-8 sm:pt-28 lg:px-12">
        <div className="flex items-center gap-2 text-text-secondary">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          <span>0{projects.length} studio initiatives</span>
        </div>
        <span className="text-text-secondary">
          Selected builds &amp; architectures
        </span>
      </div>

      {/* Main bottom-left oversized display statement + active project hint */}
      <div className="relative z-10 mx-auto mt-auto w-full max-w-[1440px] px-5 pt-16 pb-10 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-display-tight text-[clamp(3.4rem,8.4vw,7.75rem)] font-bold leading-[0.88] text-text-primary drop-shadow-[0_10px_28px_rgba(0,0,0,0.65)]"
          >
            <span className="block">Work built</span>
            <span className="block">
              to endure<span className="text-accent">.</span>
            </span>
          </motion.h1>

          {activeProject && (
            <Link
              href={`/work/${activeProject.slug}`}
              className="group inline-flex max-w-sm items-center justify-between gap-4 border border-border-subtle bg-bg-primary/75 p-4 backdrop-blur-md transition-colors hover:border-accent"
            >
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-accent">
                  Spotlight · {activeProject.index}
                </p>
                <p className="mt-1 truncate text-base font-medium text-text-primary group-hover:text-accent">
                  {activeProject.title}
                </p>
                <p className="truncate text-xs text-text-secondary">
                  {activeProject.tagline}
                </p>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-text-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </Link>
          )}
        </div>
      </div>

      {/* Bottom full-width editorial horizontal ticker / project switcher rail */}
      <div className="relative z-10 w-full overflow-hidden border-t border-border-subtle bg-bg-primary/78 backdrop-blur-md">
        <div className="flex w-max animate-marquee">
          {tickerItems.map((project, idx) => {
            const realIdx = idx % projects.length;
            const isActive = realIdx === activeIndex;
            return (
              <Link
                key={`${project.slug}-${idx}`}
                href={`/work/${project.slug}`}
                onMouseEnter={() => setActiveIndex(realIdx)}
                onFocus={() => setActiveIndex(realIdx)}
                className={`group flex w-[300px] shrink-0 items-center justify-between gap-4 border-r border-border-subtle px-6 py-4 transition-colors sm:w-[360px] lg:w-[400px] ${
                  isActive ? "bg-bg-secondary/75" : "hover:bg-bg-secondary/45"
                }`}
              >
                <div className="min-w-0">
                  <p
                    className={`truncate text-sm font-medium transition-colors ${
                      isActive ? "text-accent" : "text-text-primary group-hover:text-accent"
                    }`}
                  >
                    {project.title}
                  </p>
                  <p className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-[0.14em] text-text-secondary">
                    {project.index} · {project.classification}
                  </p>
                </div>
                <span className="shrink-0 font-display-tight text-2xl font-medium text-text-primary/90 sm:text-3xl">
                  {project.year}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
