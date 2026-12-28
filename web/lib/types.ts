export type ProjectCategory = "hpc" | "ai" | "fullstack" | "devops" | "data";

export interface Project {
  id: string;
  title: string;
  /** Optional bold line shown under the title. */
  tagline?: string;
  summary: string;
  categories: ProjectCategory[];
  stack: string[];
  /** Public repository or demo link. Omitted for private repositories. */
  href?: string;
  demo?: string;
  media?: { src: string; alt: string };
  /** Shown as a small badge, e.g. "Team of two" or "Private repo". */
  badge?: string;
  featured?: boolean;
}

export interface Role {
  id: string;
  title: string;
  org: string;
  place: string;
  start: string; // YYYY-MM
  end?: string; // YYYY-MM, undefined = present
  logo: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
}

export interface Metric {
  value: string;
  label: string;
  detail: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  /** Issuer logo in /public; falls back to a text badge if the file is missing. */
  logo?: string;
}

export interface Degree {
  degree: string;
  school: string;
  href: string;
  period: string;
  logo: string;
  notes: string[];
}

export interface NavItem {
  id: string;
  label: string;
}
