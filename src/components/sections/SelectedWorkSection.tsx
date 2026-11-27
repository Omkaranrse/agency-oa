"use client";

import dynamic from "next/dynamic";
import { getFeaturedProjects } from "@/data/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ProjectCard } from "@/components/ui/ProjectCard";

function SelectedWorkFallback() {
  const featured = getFeaturedProjects();
  return (
    <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <SectionHeader
        index="02"
        label="Selected Work"
        title="Products & platforms built in-house and with partners."
        description="Each initiative below is documented honestly—clearly distinguishing self-initiated studio products from commissioned client work."
        action={
          <ButtonLink href="/work" variant="secondary">
            View All Work
          </ButtonLink>
        }
      />
      <div className="mt-14 space-y-14">
        {featured.map((project, idx) => (
          <ProjectCard
            key={project.slug}
            project={project}
            layout={idx === 0 ? "wide" : "standard"}
          />
        ))}
      </div>
    </div>
  );
}

const WormholeShowcase = dynamic(
  () => import("@/components/effects/WormholeBackground"),
  {
    ssr: false,
    loading: () => <SelectedWorkFallback />,
  }
);

export function SelectedWorkSection() {
  const featured = getFeaturedProjects();

  return (
    <section className="relative border-b border-border-subtle bg-bg-primary">
      <WormholeShowcase
        projects={featured}
        scrollLengthVh={320}
        backgroundColor="#0D0D0D"
        gridColor="#F15A24"
        tunnelSpeed={0.0008}
        header={
          <SectionHeader
            index="02"
            label="Selected Work"
            title="Products & platforms built in-house and with partners."
            description="Self-initiated studio products projected through our 3D showcase tunnel—scroll or pick a milestone below."
            action={
              <ButtonLink href="/work" variant="secondary">
                View All Work
              </ButtonLink>
            }
          />
        }
      />
    </section>
  );
}
