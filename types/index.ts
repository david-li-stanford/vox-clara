export interface Article {
  slug: string;
  title: string;
  author: string;
  coAuthors?: string[];
  date: string;
  volume: number;
  issue: number;
  abstract: string;
  keywords: string[];
  coverImage?: string;
  featured?: boolean;
  content: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
  excerpt: string;
  coverImage?: string;
  content: string;
}

export interface Issue {
  volume: number;
  issue: number;
  title: string;
  date: string;
  coverImage: string;
  theme: string;
  articles: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  email?: string;
  linkedin?: string;
  image?: string;
}