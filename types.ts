export interface Service {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
  location: string;
}

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  company: string;
  image: string;
}