import Link from "next/link";
import {
  ArrowDownRight,
  Braces,
  Code2,
  Database,
  Globe,
  MonitorSmartphone,
  Palette,
  ShoppingCart,
  Sparkles,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    number: "01",
    title: "Frontend Development",
    description: "Building responsive and interactive web interfaces.",
    icon: Code2,
    skills: [
      "JavaScript (ES6+)",
      "React.js",
      "HTML5",
      "CSS3",
      "SASS",
      "Responsive Web Design",
      "Redux",
      "Context API",
      "REST API Integration",
    ],
  },
  {
    number: "02",
    title: "WordPress & CMS",
    description: "Developing, customizing and maintaining CMS websites.",
    icon: Globe,
    skills: [
      "WordPress",
      "Theme Customization",
      "Plugin Customization",
      "Elementor",
      "WooCommerce",
      "Joomla",
      "PHP Fundamentals",
      "CMS SEO",
      "Website Speed Optimization",
    ],
  },
  {
    number: "03",
    title: "E-commerce Development",
    description: "Setting up online stores and essential shopping features.",
    icon: ShoppingCart,
    skills: [
      "WooCommerce Store Setup",
      "Product Catalog Management",
      "Payment Gateway Integration",
      "Cart Customization",
      "Checkout Customization",
      "Shopify Fundamentals",
    ],
  },
  {
    number: "04",
    title: "Styling & UI",
    description: "Creating consistent, responsive and accessible layouts.",
    icon: Palette,
    skills: [
      "Bootstrap",
      "Tailwind CSS",
      "CSS Layouts",
      "Cross-browser Compatibility",
      "Design-to-Code Implementation",
      "Responsive UI",
    ],
  },
  {
    number: "05",
    title: "AI-Assisted Development",
    description: "Using AI tools to support everyday development workflows.",
    icon: Sparkles,
    skills: [
      "ChatGPT",
      "Claude",
      "GitHub Copilot",
      "Prompt Engineering",
      "Code Generation",
      "Debugging Assistance",
      "Code Refactoring",
      "Documentation",
      "UI Ideation",
    ],
  },
  {
    number: "06",
    title: "Development Tools",
    description: "Tools and workflows used during website development.",
    icon: Wrench,
    skills: [
      "Git",
      "GitHub",
      "Website Hosting",
      "Server Configuration",
      "Website Troubleshooting",
    ],
  },
];

const additionalSkills = [
  "Client Communication",
  "Requirement Gathering",
  "Team Collaboration",
  "Basic Graphic Design",
  "Attention to Detail",
];

export default function SkillsPage() {
  return (
    <main>
      {/* Introduction */}
      <section className="container-shell section-space">
        <p className="mb-6 text-xs font-bold uppercase tracking-[0.22em] text-primary">
          Skills & capabilities / 01
        </p>

        <h1 className="display-heading max-w-5xl text-5xl sm:text-7xl lg:text-8xl">
          Tools, skills
          <br />
          and the craft of
          <span className="text-primary"> building.</span>
        </h1>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">
          <p className="max-w-2xl text-lg leading-8 text-muted">
            A collection of technologies and practical skills I've developed
            through professional website development, frontend implementation
            and continuous learning.
          </p>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              Primary focus
            </p>
            <p className="mt-3 text-2xl font-bold">WordPress & Frontend</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Practical website development with growing expertise in React and
              modern UI development.
            </p>
          </div>
        </div>
      </section>

      {/* Skills categories */}
      <section className="container-shell pb-24">
        <div className="mb-10 flex items-center gap-3">
          <Braces size={21} className="text-primary" />
          <h2 className="text-xl font-bold">Technical skill set</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <article
                key={group.number}
                data-reveal
                className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon size={23} />
                  </div>
                  <span className="text-sm text-muted">{group.number}</span>
                </div>

                <h3 className="mt-7 text-2xl font-bold">{group.title}</h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {group.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[var(--border)] px-3 py-2 text-xs font-medium transition-colors hover:border-primary hover:text-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {group.title === "E-commerce Development" && (
                  <p className="mt-5 text-xs text-muted">
                    Shopify is currently at beginner learning level.
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Professional strengths */}
      <section className="container-shell border-t border-[var(--border)] section-space">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Beyond technology / 02
            </p>

            <h2 className="display-heading mt-5 text-4xl sm:text-6xl">
              The skills behind the code.
            </h2>

            <p className="mt-6 leading-8 text-muted">
              Good development also requires communication, understanding
              requirements and working with people to deliver useful solutions.
            </p>
          </div>

          <div className="flex flex-wrap content-start gap-3">
            {additionalSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Learning and closing */}
      <section className="container-shell pb-24">
        <div className="rounded-3xl bg-[var(--surface)] p-8 sm:p-12">
          <div className="flex items-center gap-3 text-primary">
            <MonitorSmartphone size={20} />
            <p className="text-xs font-bold uppercase tracking-[0.2em]">
              Continuous learning / 03
            </p>
          </div>

          <h2 className="display-heading mt-6 max-w-3xl text-4xl sm:text-6xl">
            Growing with modern web technologies.
          </h2>

          <p className="mt-6 max-w-2xl leading-8 text-muted">
            I'm continuing to strengthen my React development knowledge, explore
            modern dashboard interfaces, learn Shopify fundamentals and improve
            my AI-assisted development workflow.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition-transform hover:scale-105"
          >
            Let's connect
            <ArrowDownRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
