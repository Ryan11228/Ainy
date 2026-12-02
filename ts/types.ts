export interface Skill {
  name: string;
  level: number; // 0-100
}

export interface Project {
  title: string;
  description: string;
  image: string; // image link
  tags: string[];
  repo?: string;
  demo?: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  text: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  tagline: string;
  about: string;
  images: {
    profile: string;
    heroBackground: string;
    crest: string;
  };
  skills: Skill[];
  projects: Project[];
  timeline: TimelineItem[];
  socials: { label: string; url: string }[];
  email: string;
}