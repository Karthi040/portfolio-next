
"use client";

import { useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  ShoppingBag,
  Globe,
  Layers3,
  Sparkles,
  Wrench,
  Palette,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/ui/project-card";
import { HeroScene } from "@/components/sections/hero-scene";
import TechBee from "@/components/sections/tech-bee";

import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";

const projectFilters = [
  { label: "All", value: "all", icon: Layers3 },
  { label: "WordPress", value: "wordpress", icon: Globe },
  { label: "E-commerce", value: "ecommerce", icon: ShoppingBag },
  { label: "React", value: "react", icon: Code2 },
  { label: "Frontend", value: "frontend", icon: Sparkles },
];

const skillCategories = [
  { label: "WordPress Development", icon: Globe },
  { label: "Frontend Development", icon: Code2 },
  { label: "Modern Web Technologies", icon: Layers3 },
  { label: "UI Libraries & Tools", icon: Sparkles },
  { label: "Development Tools", icon: Wrench },
  { label: "Creative & AI", icon: Palette },
] as const;

type SkillCategory = (typeof skillCategories)[number]["label"];

const beeMessages: Record<SkillCategory, string> = {
  "WordPress Development":
    "Buzzing around WordPress! Let's build powerful websites and online stores.",
  "Frontend Development":
    "I love bringing interfaces to life with React, JavaScript and responsive design!",
  "Modern Web Technologies":
    "React, Next.js and TypeScript — let's build something modern!",
  "UI Libraries & Tools":
    "The right tools make every interface smoother. Let's explore them!",
  "Development Tools":
    "From coding to debugging and deployment, I'm ready to help!",
  "Creative & AI":
    "A little creativity and AI can turn big ideas into reality!",
};

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeSkillCategory, setActiveSkillCategory] =
    useState<SkillCategory>("Frontend Development");

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const tools = project.tools.map((tool) => tool.toLowerCase());

      switch (activeFilter) {
        case "wordpress":
          return tools.some((tool) => tool.includes("wordpress"));

        case "ecommerce":
          return (
            project.category.toLowerCase().includes("e-commerce") ||
            tools.some(
              (tool) =>
                tool.includes("woocommerce") ||
                tool.includes("e-commerce")
            )
          );

        case "react":
          return tools.some((tool) => tool.includes("react"));

        case "frontend":
          return tools.some(
            (tool) =>
              tool.includes("frontend") ||
              tool.includes("html") ||
              tool.includes("css") ||
              tool.includes("javascript")
          );

        default:
          return true;
      }
    });
  }, [activeFilter]);

  const visibleSkills = useMemo(
    () =>
      skills.filter((skill) => skill.category === activeSkillCategory),
    [activeSkillCategory]
  );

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

        {/* 3D HERO VISUAL */}
        <div className="relative">
          <HeroScene />
        </div>
      </section>

      {/* SELECTED WORK WITH FILTERS */}
      <section className="container-shell section-space">
        <SectionHeading
          eyebrow="Selected work"
          title={
            <>
              A few things I&apos;ve{" "}
              <span className="text-primary">worked on.</span>
            </>
          }
          description="Explore my website development, WordPress, e-commerce and frontend projects."
        />

        {/* FILTER BUTTONS */}
        <div
          className="mt-10 flex flex-wrap gap-3"
          role="group"
          aria-label="Filter projects"
        >
          {projectFilters.map((filter) => {
            const Icon = filter.icon;
            const isActive = activeFilter === filter.value;

            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "border-primary bg-primary text-white shadow-lg shadow-primary/20"
                    : "border-[var(--border)] bg-surface text-muted hover:border-primary hover:text-primary"
                }`}
              >
                <Icon size={16} />
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* PROJECT GRID */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filteredProjects.slice(0, 4).map((project) => (
            <div key={project.id} data-reveal>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="mt-10 rounded-2xl border border-[var(--border)] p-10 text-center">
            <p className="text-muted">
              No projects found in this category yet.
            </p>
          </div>
        )}

        <div className="mt-10 text-center">
          <Button href="/work" variant="secondary">
            View all projects
            <ArrowUpRight className="ml-2" size={17} />
          </Button>
        </div>
      </section>

      {/* INTERACTIVE 3D SKILLS SECTION */}
      <section className="container-shell section-space">
        <div data-reveal>
          <SectionHeading
            eyebrow="My expertise"
            title={
              <>
                Skills that bring ideas{" "}
                <span className="text-primary">to life.</span>
              </>
            }
            description="Meet my little tech assistant and explore the tools and technologies I use to create digital experiences."
          />
        </div>

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">

          {/* BEE CHARACTER */}
          <div
            className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-surface p-5 sm:p-8"
            data-reveal
          >
            {/* Decorative background */}
            <div className="pointer-events-none absolute -left-16 top-12 size-48 rounded-full bg-primary/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-12 bottom-0 size-48 rounded-full bg-accent/10 blur-3xl" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="rounded-full border border-[var(--border)] bg-background px-4 py-2 text-xs font-bold text-primary">
                MY TECH ASSISTANT
              </span>
              <span className="text-2xl" aria-hidden="true">
                ✨
              </span>
            </div>

            <div className="relative z-10">
              <TechBee />
            </div>

            {/* Bee speech bubble */}
            <div
              key={activeSkillCategory}
              className="relative z-10 mx-auto max-w-md rounded-2xl border border-[var(--border)] bg-background p-5 text-center"
              aria-live="polite"
            >
              <p className="text-sm font-bold text-primary">
                Buzz! Hello there 🐝
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                {beeMessages[activeSkillCategory]}
              </p>
            </div>

            <p className="relative z-10 mt-5 text-center text-xs text-muted">
              Choose a category and let&apos;s explore!
            </p>
          </div>

          {/* SKILL CATEGORIES AND SKILLS */}
          <div data-reveal>
            <p className="mb-5 text-sm font-bold text-muted">
              EXPLORE MY SKILLS
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {skillCategories.map((category) => {
                const Icon = category.icon;
                const isActive =
                  activeSkillCategory === category.label;

                return (
                  <button
                    key={category.label}
                    type="button"
                    onClick={() =>
                      setActiveSkillCategory(category.label)
                    }
                    aria-pressed={isActive}
                    className={`group flex min-h-[76px] items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-300 hover:-translate-y-1 ${
                      isActive
                        ? "border-primary bg-primary/10 shadow-lg shadow-primary/5"
                        : "border-[var(--border)] bg-surface hover:border-primary/60"
                    }`}
                  >
                    <span
                      className={`flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isActive
                          ? "bg-primary text-white"
                          : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white"
                      }`}
                    >
                      <Icon size={20} />
                    </span>

                    <span className="text-sm font-semibold leading-5 text-foreground">
                      {category.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* ACTIVE SKILLS */}
            <div
              key={activeSkillCategory}
              className="mt-7 rounded-2xl border border-[var(--border)] bg-surface p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-foreground">
                  {activeSkillCategory}
                </h3>
                <span className="text-xs font-semibold text-primary">
                  {visibleSkills.length} skills
                </span>
              </div>

              {visibleSkills.length > 0 ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  {visibleSkills.map((skill, index) => (
                    <span
                      key={skill.name}
                      className="skill-chip rounded-full border border-[var(--border)] bg-background px-3 py-2 text-sm text-foreground"
                      style={{
                        animationDelay: `${index * 60}ms`,
                      }}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm text-muted">
                  Skills in this category will be added soon.
                </p>
              )}
            </div>

            <div className="mt-7">
              <Button href="/skills" variant="secondary">
                Explore all skills
                <ArrowUpRight className="ml-2" size={17} />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
