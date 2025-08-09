export interface ProfileData {
  profileImage?: string;
  personalInfo: {
    name: string;
    title: string;
    summary: string;
    phone: string;
    emails: {
      gmail: string;
      microsoft: string;
      unofficial: string;
    };
    social: {
      github: string;
      linkedin: string;
    };
    address: string;
  };
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  location: string;
  cgpa?: string;
  percentage?: string;
  duration: string;
  logo?: string;
  marksCard?: string;
}

export interface Project {
  id: string;
  title: string;
  link?: string;
  techStack: string[];
  description: string;
  image?: string;
  achievements?: string[];
}

export interface Certificate {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  image?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  category: 'hackathon' | 'competition' | 'academic' | 'cultural' | 'other';
  certificate?: string;
}

export interface PortfolioData extends ProfileData {
  education: Education[];
  projects: Project[];
  certificates: Certificate[];
  achievements: Achievement[];
  skills: {
    programming: string[];
    technologies: string[];
    frameworks: string[];
    tools: string[];
  };
  hobbies: string[];
  languages: Array<{
    name: string;
    proficiency: string;
  }>;
}