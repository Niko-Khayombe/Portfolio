import raw from "./data/content.json";

export interface Screenshot { src: string; alt: string }
export interface Project {
  slug: string; name: string; category: string; status: string; tags: string[]; stack: string[];
  summary: string; details: string; highlights: string[]; repo: string; demo: string;
  featured: boolean; screenshots: Screenshot[];
  problem?: string; architecture?: string[]; inProgress?: string[];
}
export interface Content {
  profile: typeof raw.profile;
  skills: { category: string; icon: string; items: string[] }[];
  experience: typeof raw.experience;
  education: typeof raw.education;
  certifications: typeof raw.certifications;
  projects: Project[];
  offerings: { id: string; title: string; intro: string; items: { icon: string; title: string; text: string }[] }[];
}
export const content = raw as Content;
