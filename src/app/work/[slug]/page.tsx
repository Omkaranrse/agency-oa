import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { PageTransition, Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: [project.coverImage],
    },
  };
}

function ProjectDetailFallback() {
  return (
    <div aria-hidden="true" className="mt-8 space-y-10">
      <div className="space-y-6 border-b border-border-subtle pb-12">
        <div className="h-6 w-56 bg-bg-secondary" />
        <div className="h-14 w-3/4 max-w-xl bg-bg-secondary" />
        <div className="h-6 w-full max-w-2xl bg-bg-secondary" />
      </div>
      <div className="aspect-[16/9] w-full border border-border-subtle bg-bg-secondary" />
    </div>
  );
}

async function ProjectDetailContent({
  params,
}: Pick<PageProps<"/work/[slug]">, "params">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <>
      <header className="mt-8 space-y-8 border-b border-border-subtle pb-12">
        <div className="flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-[0.16em]">
          <span className="border border-accent/50 bg-accent/10 px-3 py-1 text-accent">
            {project.classification}
          </span>
          <span className="text-text-secondary">{project.category}</span>
          <span className="text-text-secondary">/ {project.year}</span>
        </div>

        <h1 className="font-display-tight text-4xl font-medium leading-[0.96] text-text-primary sm:text-6xl lg:text-7xl">
          {project.title}
        </h1>

        <p className="max-w-3xl text-lg leading-relaxed text-text-secondary sm:text-xl">
          {project.summary}
        </p>
      </header>

      <div className="mt-10 overflow-hidden border border-border-subtle bg-bg-secondary">
        <div className="relative aspect-[16/9] w-full">
          <Image
            src={project.coverImage}
            alt={project.coverAlt}
            fill
            priority
            sizes="(max-width: 1400px) 100vw, 1400px"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-12 grid gap-8 border-b border-border-subtle pb-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
            Classification
          </p>
          <p className="mt-2 text-sm text-text-primary">
            {project.classification}
          </p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
            Discipline
          </p>
          <p className="mt-2 text-sm text-text-primary">{project.category}</p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
            Role
          </p>
          <p className="mt-2 text-sm text-text-primary">{project.role}</p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
            Year
          </p>
          <p className="mt-2 text-sm text-text-primary">{project.year}</p>
        </div>
      </div>

      <div className="mt-16 grid gap-14 lg:grid-cols-12">
        <Reveal className="space-y-12 lg:col-span-7">
          <section className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              01 / The Problem
            </h2>
            <p className="text-base leading-relaxed text-text-secondary sm:text-lg">
              {project.challenge}
            </p>
          </section>

          <section className="space-y-4 border-t border-border-subtle pt-10">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              02 / Approach
            </h2>
            <p className="text-base leading-relaxed text-text-secondary sm:text-lg">
              {project.approach}
            </p>
          </section>

          <section className="space-y-4 border-t border-border-subtle pt-10">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              03 / System Architecture
            </h2>
            <ul className="space-y-3 text-base text-text-primary">
              {project.architecture.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-accent"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed text-text-secondary">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <aside className="space-y-8 lg:col-span-5">
          <div className="border border-border-subtle bg-bg-secondary p-7 sm:p-9">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              Deliverables
            </h2>
            <ul className="mt-5 space-y-3 border-t border-border-subtle pt-5 text-sm text-text-primary">
              {project.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1 w-1 shrink-0 bg-accent"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-accent">
              Technology Stack
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="border border-border-subtle bg-bg-primary px-3 py-1.5 font-mono text-xs text-text-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-8 border-t border-border-subtle pt-6">
              <ButtonLink href="/contact" variant="primary" className="w-full">
                Build Something Similar
              </ButtonLink>
            </div>
          </div>
        </aside>
      </div>

      {nextProject && nextProject.slug !== project.slug && (
        <div className="mt-20 border-t border-border-subtle pt-12">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
            Next Project
          </p>
          <Link
            href={`/work/${nextProject.slug}`}
            className="group mt-4 flex items-center justify-between gap-6 border border-border-subtle bg-bg-secondary p-6 transition-colors hover:border-accent sm:p-10"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
                {nextProject.index} / {nextProject.classification}
              </span>
              <h3 className="mt-2 font-display-tight text-2xl font-medium text-text-primary transition-colors group-hover:text-accent sm:text-4xl">
                {nextProject.title}
              </h3>
            </div>
            <ArrowUpRight
              className="h-6 w-6 shrink-0 text-text-secondary transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent"
              aria-hidden="true"
            />
          </Link>
        </div>
      )}
    </>
  );
}

export default function ProjectDetailPage({
  params,
}: PageProps<"/work/[slug]">) {
  return (
    <PageTransition>
      <article className="bg-bg-primary">
        <div className="mx-auto max-w-[1440px] px-5 pt-28 pb-20 sm:px-8 sm:pt-32 lg:px-12">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-text-secondary transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Work</span>
          </Link>

          <Suspense fallback={<ProjectDetailFallback />}>
            <ProjectDetailContent params={params} />
          </Suspense>
        </div>
      </article>
    </PageTransition>
  );
}
