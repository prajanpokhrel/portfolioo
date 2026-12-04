export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "mail" | "twitter";
}

export interface SkillGroup {
  category: string;
  description: string;
  skills: string[];
}

export interface Project {
  slug: string;
  name: string;
  description: string;
  role: string;
  stack: string[];
  features: string[];
  platforms?: string[];
  liveUrl?: string;
  githubUrl?: string;
  icon: "wallet" | "users" | "gem" | "graduation-cap" | "check-square";
}

export interface ExperienceItem {
  type: "work" | "freelance" | "project" | "education";
  title: string;
  org: string;
  period: string;
  description: string;
}
