export interface Experience {
  company: string;
  location: string;
  role: string;
  period: string;
  bullets: string[];
  environment: string[];
  logoBg?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
  iconName: string;
}

export interface Certification {
  title: string;
  issuer: string;
  id?: string;
  iconName: string;
}

export interface PipelineStep {
  id: string;
  name: string;
  description: string;
  techs: string[];
  status: 'idle' | 'processing' | 'completed' | 'error';
  inputs: string[];
  outputs: string[];
}
