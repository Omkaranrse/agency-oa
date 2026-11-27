"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  layout?: "wide" | "standard";
}

export function ProjectCard({ project, layout = "standard" }: ProjectCardProps) {
  const isWide = layout === "wide";
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  // Scroll-linked subtle parallax for the cover image
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  // Subtle 3D tilt on desktop pointer hover
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 180, damping: 24 });
  const rotateY = useSpring(rawY, { stiffness: 180, damping: 24 });

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (prefersReduced || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(-py * 5);
    rawY.set(px * 6);
  }

  function handlePointerLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <article
      ref={cardRef}
      className="group border-b border-border-subtle pb-12 last:border-b-0"
    >
      <Link
        href={`/work/${project.slug}`}
        className={`grid gap-8 ${
          isWide
            ? "lg:grid-cols-12 lg:items-end lg:gap-12"
            : "lg:grid-cols-12 lg:items-center lg:gap-10"
        }`}
      >
        <div
          style={{ perspective: 1100 }}
          className={isWide ? "lg:col-span-7" : "lg:col-span-6"}
        >
          <motion.div
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={
              prefersReduced
                ? undefined
                : { rotateX, rotateY, transformStyle: "preserve-3d" }
            }
            className="relative overflow-hidden border border-border-subtle bg-bg-secondary transition-colors duration-300 group-hover:border-accent/60"
          >
            <motion.div
              style={prefersReduced ? undefined : { y: imageY }}
              initial={false}
              whileHover={prefersReduced ? undefined : { scale: 1.05 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[16/10] w-full scale-[1.03]"
            >
              <Image
                src={project.coverImage}
                alt={project.coverAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </motion.div>

            {/* Subtle orange highlight overlay on interaction */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-accent/15 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              aria-hidden="true"
            />

            <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 border border-border-subtle bg-bg-primary/85 px-3 py-1 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-primary">
                {project.classification}
              </span>
            </div>
          </motion.div>
        </div>

        <div
          className={`flex flex-col justify-between space-y-6 ${
            isWide ? "lg:col-span-5" : "lg:col-span-6"
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em] text-text-secondary">
              <span className="text-accent">
                {project.index} / {project.category}
              </span>
              <span>{project.year}</span>
            </div>

            <h3 className="font-display-tight text-3xl font-medium text-text-primary transition-colors duration-200 group-hover:text-accent sm:text-4xl lg:text-5xl">
              {project.title}
            </h3>

            <p className="text-base leading-relaxed text-text-secondary">
              {project.summary}
            </p>
          </div>

          <div className="space-y-5 border-t border-border-subtle pt-5">
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="border border-border-subtle bg-bg-secondary px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-text-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-text-primary transition-colors group-hover:text-accent">
              <span>Inspect Case Study</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
