
import Link from "next/link";
import {
  ArrowDownRight,
  Code2,
  Globe,
  LayoutDashboard,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

const expertise = [
  {
    icon: Globe,
    number: "01",
    title: "WordPress Development",
    description:
      "WordPress theme and plugin customization, Elementor layouts, website setup, maintenance and CMS optimization.",
  },
  {
    icon: Code2,
    number: "02",
    title: "Frontend Development",
    description:
      "Responsive web interfaces using React.js, JavaScript, HTML, CSS and reusable UI components.",
  },
  {
    icon: ShoppingBag,
    number: "03",
    title: "E-commerce Development",
    description:
      "WooCommerce store setup, product catalogues, payment gateway integration and cart and checkout customization.",
  },
  {
    icon: LayoutDashboard,
    number: "04",
    title: "Dashboard Interfaces",
    description:
      "Reusable React components, tables, forms, filters, modals and exploration of Syncfusion UI components.",
  },
];

const highlights = [
  {
    value: "2.8+",
    label: "Years of experience",
  },
  {
    value: "18+",
    label: "WordPress websites",
  },
  {
    value: "2+",
    label: "WooCommerce stores",
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* Introduction */}
      <section className="container-shell section-space">
        <p className="mb-6 text-xs font-bold uppercase tracking-[0.22em] text-primary">
          About me / 01
        </p>

        <h1 className="display-heading max-w-5xl text-5xl sm:text-7xl lg:text-8xl">
          Building digital
          <br />
          experiences with
          <span className="text-primary"> purpose.</span>
        </h1>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <p className="text-2xl font-bold leading-relaxed sm:text-3xl">
              Hello, I&apos;m Karthi Subramani.
              <span className="text-muted">
                {" "}A Frontend Developer with a strong foundation in
                WordPress and practical experience in React.
              </span>
            </p>

            <div className="mt-8 space-y-5 text-base leading-8 text-muted">
              <p>
                I&apos;m a web developer based in Erode, Tamil Nadu, with
                2.8+ years of experience building websites and web
                interfaces. I enjoy turning ideas and design references
                into responsive, functional digital experiences.
              </p>

              <p>
                My professional journey includes developing and customizing
                more than 18 WordPress websites, including WooCommerce
                e-commerce stores. My work has involved theme and plugin
                customization, Elementor layouts, website configuration,
                hosting management and client communication.
              </p>

              <p>
                I have also worked with React.js on dashboard interfaces
                and reusable UI components, including tables, forms,
                filters and modals. My experience includes exploring
                Syncfusion React components for interactive dashboard
                features.
              </p>

              <p>
                I focus on writing clean code, building responsive
                layouts, troubleshooting problems and continuously
                improving my development skills. I also use AI-assisted
                development tools to support coding, debugging and
                prototyping.
              </p>
            </div>

            <Link
              href="/work"
              className="mt-9 inline-flex items-center gap-2 font-semibold text-primary transition-colors hover:text-[var(--accent)]"
            >
              Explore my projects
              <ArrowDownRight size={18} />
            </Link>
          </div>

          {/* Profile details */}
          <aside className="h-fit rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Profile
            </p>

            <div className="mt-8 space-y-6">
              <div>
                <p className="text-xs text-muted">Professional role</p>
                <p className="mt-2 text-lg font-bold">
                  Frontend Developer
                </p>
              </div>

              <div className="border-t border-[var(--border)] pt-5">
                <p className="text-xs text-muted">Specialization</p>
                <p className="mt-2 font-semibold">
                  React.js · WordPress · WooCommerce
                </p>
              </div>

              <div className="border-t border-[var(--border)] pt-5">
                <p className="text-xs text-muted">Location</p>
                <p className="mt-2 font-semibold">
                  Erode, Tamil Nadu, India
                </p>
              </div>

              <div className="border-t border-[var(--border)] pt-5">
                <p className="text-xs text-muted">Education</p>
                <p className="mt-2 font-semibold">
                  B.E. Mechatronics
                </p>
                <p className="mt-1 text-sm text-muted">
                  K.S. Rangasamy College of Technology
                </p>
              </div>

              <div className="border-t border-[var(--border)] pt-5">
                <p className="text-xs text-muted">Currently exploring</p>
                <p className="mt-2 font-semibold">
                  Modern React UI · Shopify fundamentals · AI-assisted workflows
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Career highlights */}
      <section className="container-shell border-y border-[var(--border)] py-12">
        <div className="grid gap-8 sm:grid-cols-3">
          {highlights.map((item) => (
            <div key={item.label}>
              <p className="display-heading text-5xl text-primary sm:text-6xl">
                {item.value}
              </p>
              <p className="mt-3 text-sm text-muted">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Expertise */}
      <section className="container-shell section-space">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
            What I do / 02
          </p>

          <h2 className="display-heading mt-5 text-4xl sm:text-6xl">
            Practical skills.
            <span className="text-primary"> Real experience.</span>
          </h2>

          <p className="mt-6 max-w-2xl leading-8 text-muted">
            My experience covers website development, frontend
            implementation and e-commerce solutions, with a focus on
            creating useful and maintainable digital products.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {expertise.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                data-reveal
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <Icon size={27} className="text-primary" />
                  <span className="text-sm text-muted">{item.number}</span>
                </div>

                <h3 className="mt-9 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-muted">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Development approach */}
      <section className="container-shell pb-24">
        <div className="grid gap-8 rounded-3xl bg-[var(--surface)] p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="flex items-center gap-3 text-primary">
              <Sparkles size={19} />
              <p className="text-xs font-bold uppercase tracking-[0.2em]">
                My approach / 03
              </p>
            </div>

            <h2 className="display-heading mt-6 max-w-3xl text-4xl sm:text-6xl">
              Good websites should work as beautifully as they look.
            </h2>

            <p className="mt-6 max-w-2xl leading-8 text-muted">
              I value responsive design, clean implementation,
              performance, usability and continuous learning. My goal
              is to create websites and interfaces that solve practical
              problems for the people who use them.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition-transform hover:scale-105"
          >
            Let&apos;s connect
            <ArrowDownRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
