import type { Experience } from "@/types/portfolio";

export const experience: Experience[] = [
  {
    id: "byzero-technologies",
    company: "Byzero Technologies",
    role: "Web Developer",
    location: "Erode, India",
    startDate: "November 2021",
    endDate: "May 2023",
    summary:
      "Worked on 15+ websites, developing and customising WordPress sites for client requirements.",
    responsibilities: [
      "Developed and customised WordPress websites.",
      "Customised themes and plugins based on project requirements.",
      "Built responsive layouts using HTML, CSS and JavaScript.",
      "Made small PHP customisations through functions.php.",
      "Updated website content, layouts and functionality.",
      "Handled website maintenance and layout fixes.",
    ],
    technologies: ["WordPress", "HTML", "CSS", "JavaScript", "PHP"],
  },
  {
    id: "priyam-consultancy-services",
    company: "Priyam Consultancy Services",
    role: "Frontend Developer",
    location: "Coimbatore, India",
    startDate: "June 2025",
    endDate: "August 2025",
    summary:
      "Worked on responsive frontend implementation, Figma design conversion and API-connected interfaces.",
    responsibilities: [
      "Converted Figma designs into responsive webpages.",
      "Implemented frontend layouts.",
      "Worked with WordPress and React components.",
      "Integrated REST APIs.",
      "Focused on visual accuracy and responsive behaviour.",
    ],
    technologies: ["WordPress", "React", "HTML", "CSS", "JavaScript", "REST APIs", "Figma"],
  },
];
