export type ExperienceLabel =
  | "Professional experience"
  | "Project experience"
  | "Currently learning";

export type SkillCategory =
  | "WordPress Development"
  | "Frontend Development"
  | "Modern Web Technologies"
  | "UI Libraries & Tools"
  | "Development Tools"
  | "Creative & AI";

export type Skill = {
  name: string;
  category: SkillCategory;
  experience: ExperienceLabel;
  description?: string;
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
};

export type ProjectStatus = "completed" | "in-progress" | "concept";

export type ProjectChallenge = {
  problem: string;
  solution: string;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  objective: string;
  requirement: string;
  role: string;
  responsibilities: string[];
  process: string[];
  features: string[];
  challenges: ProjectChallenge[];
  tools: string[];
  thumbnail: string;
  gallery: string[];
  liveUrl?: string;
  githubUrl?: string;
  results?: string[];
  isPlaceholderImage: boolean;
};

export type Service = {
  id: string;
  title: string;
  description: string;
  isCreativeService: boolean;
};

export type SocialLink = {
  label: string;
  href: string;
  isPlaceholder: boolean;
};
