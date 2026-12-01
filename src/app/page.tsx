import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/ui/project-card";
import { HeroScene } from "@/components/sections/hero-scene";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";

export default function HomePage() {
  return (
    <main>
      {/* HERO SECTION */}
      <section
        data-reveal
        className="container-shell grid min-h-[calc(100svh-76px)] items-center gap-6 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-0 lg:py-8"
      >
        <div className="relative z-10">
          <div className="mb-7 flex items-center gap-3">
            <span className="size-2 rounded-full bg-primary" />
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
              {profile.role}
            </p>
          </div>

          <h1 className="display-heading max-w-4xl text-5xl sm:text-7xl lg:text-[clamp(4.5rem,7vw,7.5rem)]">
            Designing
            <br />
            <span className="text-primary">digital</span>
            <br />
            experiences.
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-muted sm:text-lg">
            {profile.introduction}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/work">
              Explore my work
              <ArrowDownRight className="ml-2" size={17} />
            </Button>

            <Button href="/contact" variant="secondary">
              Let&apos;s collaborate
              <ArrowUpRight className="ml-2" size={17} />
            </Button>
          </div>

          <p className="mt-12 text-sm text-muted">
            Karthi Subramani <span className="mx-2">·</span> Erode, India
          </p>
        </div>

        {/* 3D VISUAL */}
        <div className="relative">
          <HeroScene />
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="container-shell section-space">
        <SectionHeading
          eyebrow="Selected work"
          title={
            <>
              A few things I&apos;ve{" "}
              <span className="text-primary">worked on.</span>
            </>
          }
          description="A growing selection of website development, frontend and creative projects."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.slice(0, 4).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </main>
  );
}
