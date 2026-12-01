import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    id: "wordpress-client-websites",
    slug: "wordpress-client-websites",
    title: "WordPress Client Websites",
    category: "WordPress Development",
    status: "completed",
    summary:
      "Developing and customising client websites to meet different project requirements.",
    objective:
      "Build and maintain WordPress websites with layouts and functionality tailored to client requirements.",
    requirement:
      "Client requirements varied by project. Individual client case studies can be added as verified details and approved screenshots become available.",
    role: "Web Developer",
    responsibilities: [
      "WordPress development and website customisation.",
      "Theme customisation and plugin configuration.",
      "Responsive frontend implementation.",
      "Website maintenance and updates.",
      "HTML, CSS and JavaScript customisation.",
      "Small PHP changes through functions.php.",
    ],
    process: [
      "Understand the project requirements.",
      "Customise the WordPress theme and required plugins.",
      "Implement responsive layouts and frontend adjustments.",
      "Review website pages and address layout issues.",
    ],
    features: [
      "WordPress content management.",
      "Responsive page layouts.",
      "Theme and plugin customisation.",
      "Ongoing website updates and maintenance.",
    ],
    challenges: [],
    tools: ["WordPress", "HTML", "CSS", "JavaScript", "PHP", "WooCommerce"],
    thumbnail: "/projects/wordpress-placeholder.svg",
    gallery: ["/projects/wordpress-placeholder.svg"],
    isPlaceholderImage: true,
  },
  {
    id: "sastika-trends",
    slug: "sastika-trends",
    title: "Sastika Trends",
    category: "E-commerce & Affiliate",
    status: "completed",
    summary:
      "A product discovery website concept focused on technology, lifestyle and useful products.",
    objective:
      "Present selected products through an organised and responsive product discovery experience.",
    requirement:
      "Show product information in a clear structure and make product browsing straightforward.",
    role: "Personal project",
    responsibilities: [
      "Website structure and product presentation.",
      "Responsive UI and product listing layouts.",
      "Frontend implementation.",
      "Affiliate content presentation.",
    ],
    process: [
      "Plan the website structure and product categories.",
      "Create product presentation layouts.",
      "Implement responsive page components.",
    ],
    features: [
      "Product discovery and listing presentation.",
      "Responsive product cards.",
      "Technology and lifestyle product content.",
    ],
    challenges: [],
    tools: ["Next.js", "React", "Frontend development"],
    thumbnail: "/projects/sastika-placeholder.svg",
    gallery: ["/projects/sastika-placeholder.svg"],
    isPlaceholderImage: true,
  },
  {
    id: "sterlo-dashboard",
    slug: "sterlo-dashboard",
    title: "Sterlo Dashboard",
    category: "React Projects",
    status: "in-progress",
    summary:
      "An ongoing learning and implementation effort exploring Syncfusion React UI components for dashboard interfaces.",
    objective:
      "Explore reusable React UI components and dashboard interface patterns.",
    requirement:
      "Learn and implement dashboard areas such as menus, sidebars, create screens, reports and grouping.",
    role: "Learning / In-progress development",
    responsibilities: [
      "Exploring Syncfusion React components.",
      "Working on menu and sidebar components.",
      "Studying create screens and report layouts.",
      "Exploring grouping and reusable UI patterns.",
    ],
    process: [
      "Study the component APIs and examples.",
      "Implement individual interface components.",
      "Review behaviour and responsive layouts.",
    ],
    features: [
      "Menu and sidebar exploration.",
      "Create screen layouts.",
      "Report and grouping exploration.",
    ],
    challenges: [],
    tools: ["React", "Syncfusion React"],
    thumbnail: "/projects/sterlo-placeholder.svg",
    gallery: ["/projects/sterlo-placeholder.svg"],
    isPlaceholderImage: true,
  },
  {
    id: "wow-travels",
    slug: "wow-travels",
    title: "Wow Travels",
    category: "Creative & AI",
    status: "concept",
    summary:
      "Creative promotional video planning for a travel business.",
    objective:
      "Develop promotional video content to introduce travel services to potential customers.",
    requirement:
      "Plan connected promotional scenes and a clear narrative for a short-form travel campaign.",
    role: "Creative project",
    responsibilities: [
      "Creative concept development.",
      "Storyboarding and scene planning.",
      "AI-assisted video creation.",
      "Promotional content development.",
    ],
    process: [
      "Develop the campaign concept.",
      "Plan the scene sequence and continuity.",
      "Prepare prompts and creative direction.",
    ],
    features: [
      "Promotional video concept.",
      "Scene-by-scene storyboarding.",
      "AI-assisted creative production.",
    ],
    challenges: [],
    tools: ["AI-assisted video tools", "Storyboarding"],
    thumbnail: "/projects/wow-travels-placeholder.svg",
    gallery: ["/projects/wow-travels-placeholder.svg"],
    isPlaceholderImage: true,
  },
  {
    id: "personal-portfolio",
    slug: "personal-portfolio",
    title: "Personal Portfolio Website",
    category: "Frontend Development",
    status: "in-progress",
    summary:
      "A multi-page personal portfolio being developed to present professional experience, projects and technical skills.",
    objective:
      "Create a recruiter-focused portfolio with modern frontend architecture and interactive visual experiences.",
    requirement:
      "Present real professional experience and project case studies in a responsive, accessible website.",
    role: "Personal project",
    responsibilities: [
      "Portfolio architecture and UI implementation.",
      "Responsive page development.",
      "Interactive 3D and animation exploration.",
    ],
    process: [
      "Establish the design system and application architecture.",
      "Build reusable page layouts and components.",
      "Develop interactive 3D and motion experiences.",
    ],
    features: [
      "Multi-page Next.js architecture.",
      "Interactive Three.js hero concept.",
      "GSAP and Motion-based interface animation.",
    ],
    challenges: [],
    tools: ["Next.js", "React", "TypeScript", "Three.js", "GSAP", "Motion", "Lenis"],
    thumbnail: "/projects/portfolio-placeholder.svg",
    gallery: ["/projects/portfolio-placeholder.svg"],
    isPlaceholderImage: true,
  },
];
