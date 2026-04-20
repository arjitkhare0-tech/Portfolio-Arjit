export interface Project {
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  featured?: boolean;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Experience {
  title: string;
  company: string;
  duration: string;
  achievements: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
