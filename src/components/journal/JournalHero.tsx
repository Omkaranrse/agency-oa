"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { JournalEntry } from "@/data/journal";
import { EditorialGridOverlay } from "@/components/ui/EditorialGridOverlay";

interface JournalHeroProps {
  entries: JournalEntry[];
}

export function JournalHero({ entries }: JournalHeroProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeEntry = entries[selectedIdx] ?? entries[0];

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden border-b border-border-subtle bg-bg-primary">
      {/* Full-bleed atmospheric tram / overcast evening editorial photograph */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/journal-editorial.jpg"
          alt="Moody rain-streaked architectural glass window looking toward a warm glowing orange sign"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-bg-primary/80 via-bg-primary/25 to-bg-primary/55"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/35 to-bg-primary/45"
          aria-hidden="true"
        />
      </div>

      <EditorialGridOverlay tone="dark" />

      {/* Main stacked editorial container */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-col justify-between px-5 pt-24 pb-10 sm:px-8 sm:pt-28 sm:pb-12 lg:px-12">
        {/* Top-left colossal stacked display title */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-accent">
            01 / Studio Journal
          </p>
          <h1 className="font-display-tight text-[clamp(3.1rem,7.8vw,6.8rem)] font-bold leading-[0.88] text-text-primary drop-shadow-[0_8px_24px_rgba(0,0,0,0.6)]">
            <span className="block">Notes</span>
            <span className="block">from the</span>
            <span className="block">
              room<span className="text-accent">.</span>
            </span>
          </h1>
        </motion.div>

        {/* Bottom row: Selected article feature (left) + Translucent Contents sidebar (right) */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
          {/* Bottom-left active article spotlight */}
          {activeEntry && (
            <div className="space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.15em] text-accent">
                <span>{activeEntry.category}</span>
                <span className="text-text-secondary">·</span>
                <time dateTime={activeEntry.date} className="text-text-secondary">
                  {activeEntry.date}
                </time>
                <span className="text-text-secondary">·</span>
                <span className="text-text-secondary">{activeEntry.readTime}</span>
              </div>

              <h2 className="max-w-2xl font-display-tight text-2xl font-medium leading-[1.08] text-text-primary sm:text-4xl lg:text-[2.6rem]">
                <Link
                  href={`/journal/${activeEntry.slug}`}
                  className="transition-colors hover:text-accent"
                >
                  {activeEntry.title}
                </Link>
              </h2>

              <p className="max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
                {activeEntry.excerpt}
              </p>

              <div className="pt-1">
                <Link
                  href={`/journal/${activeEntry.slug}`}
                  className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-text-primary transition-colors hover:text-accent"
                >
                  <span>Read Essay</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          )}

          {/* Bottom-right floating translucent Contents index */}
          <aside className="lg:col-span-5 lg:flex lg:justify-end">
            <div className="w-full max-w-md border border-border-subtle bg-bg-primary/75 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-border-subtle px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em]">
                <span className="text-text-primary">Contents</span>
                <span className="text-accent">0{entries.length} Notes</span>
              </div>
              <ul className="divide-y divide-border-subtle">
                {entries.map((entry, idx) => {
                  const isActive = idx === selectedIdx;
                  return (
                    <li key={entry.slug}>
                      <Link
                        href={`/journal/${entry.slug}`}
                        onMouseEnter={() => setSelectedIdx(idx)}
                        onFocus={() => setSelectedIdx(idx)}
                        className={`group flex items-start justify-between gap-4 px-5 py-4 transition-colors ${
                          isActive
                            ? "bg-bg-secondary/85"
                            : "hover:bg-bg-secondary/45"
                        }`}
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-text-secondary">
                            <time dateTime={entry.date}>{entry.date}</time>
                            <span>·</span>
                            <span className={isActive ? "text-accent" : ""}>
                              {entry.category}
                            </span>
                          </div>
                          <p
                            className={`text-sm font-medium leading-snug transition-colors ${
                              isActive
                                ? "text-accent"
                                : "text-text-primary group-hover:text-accent"
                            }`}
                          >
                            {entry.title}
                          </p>
                        </div>
                        <ArrowUpRight
                          className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                            isActive ? "text-accent" : "text-text-secondary"
                          }`}
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
