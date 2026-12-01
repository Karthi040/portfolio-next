import type { Metadata } from "next";
import { ProjectCard } from "@/components/ui/project-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected website development, frontend and creative projects by Karthi Subramani.",
};

export default function WorkPage() {
  return (
    <main className="container-shell section-space">
      <SectionHeading
        eyebrow="Portfolio"
        title={<>Selected <span className="text-primary">work.</span></>}
        description="Explore my WordPress, frontend, React learning and creative projects. Project statuses and placeholder visuals are labelled honestly."
      />
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </main>
  );
}
