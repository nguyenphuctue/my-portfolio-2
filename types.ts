
export interface Experience {
  company: string;
  role: string;
  period: string;
  descriptions: string[];
}

export interface Education {
  school: string;
  period: string;
  major: string;
}

export interface Project {
  title: string;
  period: string;
  client?: string;
  teamSize?: number;
  role: string;
  technologies: string[];
  description: string;
}

export interface Award {
  date: string;
  title: string;
}

export interface PortfolioData {
  name: string;
  role: string;
  birthDate: string;
  gender: string;
  phone: string;
  email: string;
  address: string;
  summary: string;
  education: Education[];
  experience: Experience[];
  skills: {
    frontend: string[];
    backend: string[];
    database: string[];
    devops: string[];
  };
  awards: Award[];
  projects: Project[];
  interests: string;
}
