import type { Skill } from "@/types/portfolio";

export const skills: Skill[] = [
  ...[
    "WordPress CMS",
    "Theme customisation",
    "Plugin configuration",
    "WooCommerce",
    "PHP customisation",
    "functions.php",
    "Website maintenance",
    "Website troubleshooting",
    "Responsive development",
  ].map((name) => ({
    name,
    category: "WordPress Development" as const,
    experience: "Professional experience" as const,
  })),
  ...[
    "HTML5",
    "CSS3",
    "JavaScript",
    "Responsive design",
    "React components",
    "REST API integration",
    "Figma-to-frontend",
    "Bootstrap",
  ].map((name) => ({
    name,
    category: "Frontend Development" as const,
    experience: "Professional experience" as const,
  })),
  ...[
    "Next.js",
    "TypeScript",
    "React architecture",
    "Reusable components",
    "Routing",
  ].map((name) => ({
    name,
    category: "Modern Web Technologies" as const,
    experience: "Currently learning" as const,
  })),
  ...["Syncfusion React", "Bootstrap", "Figma", "Browser DevTools", "Font Awesome"].map(
    (name) => ({
      name,
      category: "UI Libraries & Tools" as const,
      experience: "Project experience" as const,
    }),
  ),
  ...["Git", "GitHub", "Vercel", "VS Code", "WordPress hosting", "Deployment workflows"].map(
    (name) => ({
      name,
      category: "Development Tools" as const,
      experience: "Project experience" as const,
    }),
  ),
  ...[
    "AI-assisted image creation",
    "AI-assisted video creation",
    "Digital design",
    "Social media creatives",
  ].map((name) => ({
    name,
    category: "Creative & AI" as const,
    experience: "Project experience" as const,
  })),
];
