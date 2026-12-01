import Link from "next/link";
import {
  ArrowDownRight,
  BriefcaseBusiness,
  Code2,
  Globe,
  Users,
} from "lucide-react";

const experiences = [
  {
    number: "01",
    company: "Sterlo",
    role: "Technical Analyst",
    period: "August 2025 – March 2026",
    location: "Erode, Tamil Nadu, India",
    description:
      "Contributed to technical analysis and frontend-related tasks for web applications and dashboard interfaces.",
    responsibilities: [
      "Worked with React.js and WordPress on responsive interfaces and website maintenance.",
      "Explored Syncfusion React UI components for dashboard development, including forms, grids and navigation elements.",
      "Used AI coding assistants to support debugging, understand implementation approaches and explore solutions.",
    ],
    technologies: ["React.js", "WordPress", "Syncfusion", "AI Tools"],
    icon: Code2,
  },
  {
    number: "02",
    company: "Priyam Consultancy Services",
    role: "WordPress Developer",
    period: "June 2025 – August 2025",
    location: "Coimbatore North, Tamil Nadu, India",
    description:
      "Developed and delivered client websites using WordPress, from initial setup through launch.",
    responsibilities: [
      "Customized WordPress themes, plugins and page layouts to meet project requirements.",
      "Managed website hosting and server configuration for client projects.",
      "Coordinated directly with clients to understand requirements and support project delivery.",
      "Created basic graphic design assets for website content and branding needs.",
    ],
    technologies: ["WordPress", "Elementor", "HTML", "CSS", "Hosting"],
    icon: Globe,
  },
  {
    number: "03",
    company: "Byzero Technologies",
    role: "Lead WordPress Developer",
    period: "November 2021 – May 2023",
    location: "Erode, Tamil Nadu, India",
    description:
      "Led the development of 15+ websites using WordPress and Joomla.",
    responsibilities: [
      "Customized themes and plugins and developed responsive pages using HTML, CSS and JavaScript.",
      "Managed client communication and requirements throughout the project lifecycle.",
      "Collaborated on turning design mockups into functional, cross-browser-compatible web pages.",
      "Supported website and branding requirements with basic graphic design work.",
    ],
    technologies: ["WordPress", "Joomla", "HTML", "CSS", "JavaScript"],
    icon: BriefcaseBusiness,
  },
];

export default function ExperiencePage() {
  return (
    <main>
      {/* Page introduction */}
      <section className="container-shell section-space">
        <p className="mb-6 text-xs font-bold uppercase tracking-[0.22em] text-primary">
          Career journey / 01
        </p>

        <h1 className="display-heading max-w-5xl text-5xl sm:text-7xl lg:text-8xl">
          Experience built
          <br />
          through <span className="text-primary">real work.</span>
        </h1>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.6fr] lg:items-end">
          <p className="max-w-2xl text-lg leading-8 text-muted">
            My professional journey spans WordPress development, client website
            delivery and frontend development. Each role has helped me
            strengthen my technical skills and understand how to build practical
            web solutions.
          </p>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              Professional background
            </p>
            <p className="mt-3 text-3xl font-bold">2.8+ years</p>
            <p className="mt-2 text-sm text-muted">
              Experience stated in my professional resume
            </p>
          </div>
        </div>
      </section>

      {/* Career timeline */}
      <section className="container-shell pb-24">
        <div className="mb-12 flex items-center gap-3">
          <BriefcaseBusiness size={20} className="text-primary" />
          <h2 className="text-xl font-bold">Professional experience</h2>
        </div>

        <div className="relative space-y-8">
          <div className="absolute bottom-8 left-[19px] top-8 hidden w-px bg-[var(--border)] sm:block" />

          {experiences.map((experience) => {
            const Icon = experience.icon;

            return (
              <article
                key={experience.number}
                data-reveal
                className="relative grid gap-6 sm:grid-cols-[42px_1fr] sm:gap-7"
              >
                <div className="relative z-10 hidden size-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)] sm:flex">
                  <Icon size={18} className="text-primary" />
                </div>

                <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-9">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                      Experience {experience.number}
                    </span>

                    <span className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-muted">
                      {experience.period}
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-bold sm:text-3xl">
                    {experience.company}
                  </h3>

                  <p className="mt-2 font-semibold text-primary">
                    {experience.role}
                  </p>

                  <p className="mt-2 text-sm text-muted">
                    {experience.location}
                  </p>

                  <p className="mt-7 max-w-3xl leading-8 text-muted">
                    {experience.description}
                  </p>

                  <div className="mt-8">
                    <h4 className="text-sm font-bold">Responsibilities</h4>

                    <ul className="mt-4 space-y-3">
                      {experience.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-sm leading-7 text-muted"
                        >
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-[var(--border)] pt-6">
                    <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-muted">
                      Technologies and areas
                    </h4>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {experience.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-full border border-[var(--border)] px-3 py-2 text-xs font-medium"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Closing section */}
      <section className="container-shell pb-24">
        <div className="rounded-3xl bg-[var(--surface)] p-8 sm:p-12">
          <div className="flex items-center gap-3 text-primary">
            <Users size={20} />
            <p className="text-xs font-bold uppercase tracking-[0.2em]">
              What's next
            </p>
          </div>

          <h2 className="display-heading mt-6 max-w-3xl text-4xl sm:text-6xl">
            Always learning.
            <span className="text-primary"> Always building.</span>
          </h2>

          <p className="mt-6 max-w-2xl leading-8 text-muted">
            I'm interested in opportunities where I can contribute my WordPress
            and frontend development experience while continuing to grow with
            modern web technologies.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition-transform hover:scale-105"
          >
            Contact me
            <ArrowDownRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
