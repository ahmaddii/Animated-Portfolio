import type { LucideIcon } from 'lucide-react';

export interface NavItem {
  id: string;
  num: string;
  label: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Badge {
  icon: LucideIcon;
  label: string;
}

export interface PersonalInfoItem {
  label: string;
  value: string;
}

export interface ProjectLinks {
  visit: string;
  demo: string;
}

export interface Project {
  n: string;
  tags: string;
  status: string;
  title: string;
  desc: string;
  gradient: string;
  accent: string;
  overview: string;
  problem: string;
  approach: string;
  features: string[];
  techStack: string[];
  result: string;
  builtDesc: string;
  image?: string;
  images?: string[];
  links: ProjectLinks;
}

export interface FeaturedProjectData extends Omit<Project, 'n'> {
  index: string;
  badge: string;
  mockHeadline1: string;
  mockHeadline2: string;
  mockDesc: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

export interface ContactLink {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string;
}

export interface Review {
  stars: number;
  tags: string[];
  quote: string;
  reply: string;
  date: string;
}

export type StackGroups = Record<string, string[]>;
