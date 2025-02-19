export type AppType = 'mobile' | 'web' | 'backend' | 'fullstack';
export type Platform = 'ios' | 'android' | 'both' | 'react' | 'vue' | 'angular' | 'nextjs' | 'nodejs' | 'django' | 'firebase' | 'spring';

export interface Requirement {
  id: string;
  label: string;
  selected: boolean;
  description: string;
}

export interface StackRecommendation {
  frontend?: string[];
  backend?: string[];
  database?: string[];
  tools?: string[];
  description: string;
}