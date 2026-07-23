import type { StackGroups, ContactLink } from '@/types';
import { Linkedin, Github, Phone, Globe } from 'lucide-react';

export const STACK: StackGroups = {
  Frontend: ['React', 'Flutter', 'TypeScript', 'Tailwind CSS'],
  Backend: ['Node.js', 'Express', 'FastAPI', 'REST APIs', 'Supabase'],
  'AI & Data': ['Python', 'OpenAI API', 'MongoDB'],
  Tools: ['Git', 'Docker', 'Figma'],
};

export const AI_ML_SKILLS: StackGroups = {
  'Modeling & Libraries': ['Scikit-Learn', 'ML Algorithms', 'Model Fine-Tuning', 'ML Pipelines'],
  'Data Processing': ['Feature Engineering', 'Feature Encoding', 'Preprocessing', 'Scaling', 'Transformation', 'Data PipeLines'],
  'Core Tools': ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
  Environments: ['Google Colab', 'Jupyter Notebook', 'Kaggle'],
};

export const TAGS: string[] = ['FEATURED', 'AI', 'REACT', 'NODE.JS', 'FLUTTER', 'FASTAPI'];

export const CONTACT_LINKS: ContactLink[] = [
  { icon: Linkedin, label: 'LinkedIn', value: 'Connect', href: 'https://www.linkedin.com/in/malik-ahmad-rasheed-3768902a9/' },
  { icon: Github, label: 'GitHub', value: 'ahmaddii', href: 'https://github.com/ahmaddii' },
  { icon: Phone, label: 'Phone', value: '+92 3047058585', href: 'tel:+923047058585' },
  { icon: Globe, label: 'Website', value: 'malikahmadrasheed.vercel.app', href: 'https://malikahmadrasheed.vercel.app/' },
];
