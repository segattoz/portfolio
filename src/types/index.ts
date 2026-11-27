export interface Project {
  slug: string;
  name: string;
  category: string;
  filter: string;
  summary: string;
  context: string;
  challenge: string;
  contributions: string[];
  technologies: string[];
  result: string;
  learning: string;
  images: { src: string; alt: string }[];
  color: string;
}
export interface Experience {
  company: string;
  role: string;
  period: string;
  responsibilities: string[];
  projects: string[];
  skills: string[];
}
export interface Education {
  title: string;
  institution: string;
  date: string;
  validationUrl?: string;
}
export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}
