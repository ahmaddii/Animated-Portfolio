import { Sparkles, Cpu, Users } from 'lucide-react';
import type { NavItem, Stat, Badge, PersonalInfoItem } from '@/types';

export const NAV: NavItem[] = [
  { id: 'intro', num: '01', label: 'Intro' },
  { id: 'about', num: '02', label: 'About' },
  { id: 'education', num: '03', label: 'Education' },
  { id: 'ai-ml', num: '04', label: 'AI & ML' },
  { id: 'projects', num: '05', label: 'Projects' },
  { id: 'expertise', num: '06', label: 'Achievements' },
  { id: 'stack', num: '07', label: 'Stack' },
  { id: 'contact', num: '08', label: 'Contact' },
];

export const STATS: Stat[] = [
  { value: '10+', label: 'PROJECTS' },
  { value: 'AI/ML', label: 'FOCUS' },
  { value: '3.42', label: 'CGPA / 4.00' },
  { value: 'Islamabad', label: 'PAKISTAN' },
];

export const BADGES: Badge[] = [
  { icon: Sparkles, label: 'AI-Powered Solutions' },
  { icon: Cpu, label: 'Web & Mobile Dev' },
  { icon: Users, label: 'Tech Community Leader' },
];

export const PERSONAL_INFO: PersonalInfoItem[] = [
  { label: 'Projects', value: '10+ Completed' },
  { label: 'Degree', value: 'BS Software Engineering' },
  { label: 'Location', value: 'Islamabad, Pakistan' },
  { label: 'Availability', value: 'Open to Opportunities' },
];

export const EDUCATION_POINTS: string[] = [
  'CGPA: 3.42/4.00',
  'Tech stack focus in AI, Machine Learning, and App Development',
  'Active in tech communities and leadership roles',
];

export const SKILLS_MARQUEE: string[] = [
  'REACT', 'FLUTTER', 'NODE.JS', 'GOLANG', 'TYPESCRIPT', 'AI/ML',
  'GEMINI API', 'FASTAPI', 'PYTHON', 'MONGODB', 'KAGGLE', 'FIREBASE', 'SUPABASE', 'JWT AUTH',
  'SCIKIT-LEARN', 'PANDAS', 'NUMPY', 'AGILE', 'REST APIS', 'UI/UX',
];

export const EXPERTISE: string[] = [
  'Cross-platform mobile development',
  'Complex API integration',
  'Real-time data sync and offline support using open-source databases',
  'Performance optimization',
  'Technical training and mentoring',
  'Strong OOP and data structures',
  'Software requirement engineering',
  'Software design and architecture',
  'UI/UX awareness — responsive design, usability principles',
  'Agile & team collaboration',
  'AI-integrated apps using Gemini or OpenAI',
  'Performance optimization — app responsiveness, lazy loading, caching',
  'Authentication & authorization — JWT, Firebase Auth, Supabase Auth',
  'Golang and JavaScript',
  'App localization',
  'AI-automated tasks using Gemini',
];
