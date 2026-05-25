// types.ts
export interface Project {
  title: string;
  description: string;
  githubUrl: string;
  liveUrl: string;
  stack: string[];
  imageUrl: string;
  challenges: string;
  solution: string;
  learnings: string[];
}

export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface EducationInfo {
  university: string;
  location: string;
  degree: string;
  major: string;
  dates: string;
  grade?: string;
  coursework: string[];
}

export interface Certificate {
  name: string;
  organization: string;
  date: string;
  credentialUrl: string;
  imageUrl: string;
}

export interface ThemeColors {
  primary: string;
  background: string;
  card: string;
  cardBorder: string;
  textPrimary: string;
  textSecondary: string;
  textAccent: string;
}

export interface Theme {
  name: string;
  type: 'dark' | 'light';
  colors: ThemeColors;
}