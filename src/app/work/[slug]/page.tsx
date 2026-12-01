import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  return { title: project.title, description: project.summary };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="container-shell section-space">
      <Link href="/work" className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
        <ArrowLeft size={16} /> Back to work
      </Link>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{project.category}</p>
      <h1 className="display-heading mt-5 max-w-5xl text-5xl sm:text-7xl">{project.title}</h1>
      <p className="mt-6 max-w-3xl text-lg leading-8 text-muted">{project.summary}</p>
      <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-[2rem] border border-[var(--border)]">
        <Image src={project.thumbnail} alt={`${project.title} preview`} fill priority className="object-cover" />
      </div>
      {project.isPlaceholderImage ? (
        <p className="mt-3 text-xs text-muted">Illustrative placeholder artwork — replace with an authentic project screenshot.</p>
      ) : null}
      <div className="mt-16 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Project overview</p>
          <h2 className="mt-4 font-display text-3xl font-bold">{project.objective}</h2>
          <p className="mt-5 leading-8 text-muted">{project.requirement}</p>
          <p className="mt-5 text-sm"><strong>My role:</strong> {project.role}</p>
          <p className="mt-3 text-sm"><strong>Status:</strong> {project.status.replace("-", " ")}</p>
        </div>
        <div className="space-y-10">
          <section>
            <h3 className="font-display text-2xl font-bold">My contribution</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-muted">
              {project.responsibilities.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
          <section>
            <h3 className="font-display text-2xl font-bold">Tools and technologies</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span key={tool} className="rounded-full border border-[var(--border)] px-4 py-2 text-sm">{tool}</span>
              ))}
            </div>
          </section>
          <section>
            <h3 className="font-display text-2xl font-bold">Features and focus</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-muted">
              {project.features.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
          {project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
              Visit project <ArrowUpRight size={16} />
            </a>
          ) : null}
        </div>
      </div>
    </main>
  );
}
