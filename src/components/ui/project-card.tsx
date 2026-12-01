import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/portfolio";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)]">
      <Link href={`/work/${project.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-[var(--background)]">
          <Image
            src={project.thumbnail}
            alt={`${project.title} project preview`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute left-5 top-5 rounded-full bg-[var(--background)]/90 px-3 py-1.5 text-xs font-semibold backdrop-blur">
            {project.status === "in-progress"
              ? "In progress"
              : project.status === "concept"
                ? "Creative concept"
                : "Project"}
          </span>
        </div>
        <div className="flex items-start justify-between gap-5 p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              {project.category}
            </p>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight">
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted">{project.summary}</p>
          </div>
          <span className="mt-1 inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-primary group-hover:text-primary">
            <ArrowUpRight size={18} />
          </span>
        </div>
      </Link>
    </article>
  );
}
