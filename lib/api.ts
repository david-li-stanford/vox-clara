import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import { Article, BlogPost, Issue } from '@/types';

const articlesDirectory = path.join(process.cwd(), 'content/articles');
const blogDirectory = path.join(process.cwd(), 'content/blog');
const issuesDirectory = path.join(process.cwd(), 'content/issues');

export async function getArticleBySlug(year: string, slug: string): Promise<Article> {
  const fullPath = path.join(articlesDirectory, year, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  
  const processedContent = await remark().use(html).process(content);
  const contentHtml = processedContent.toString();

  return {
    slug,
    title: data.title,
    author: data.author,
    coAuthors: data.coAuthors,
    date: data.date,
    volume: data.volume,
    issue: data.issue,
    abstract: data.abstract,
    keywords: data.keywords,
    coverImage: data.coverImage,
    featured: data.featured,
    content: contentHtml,
  };
}

export function getAllArticles(): Article[] {
  const years = fs.readdirSync(articlesDirectory);
  const articles: Article[] = [];
  
  years.forEach(year => {
    const yearPath = path.join(articlesDirectory, year);
    if (fs.statSync(yearPath).isDirectory()) {
      const files = fs.readdirSync(yearPath);
      files.forEach(fileName => {
        if (fileName.endsWith('.md')) {
          const slug = fileName.replace(/\.md$/, '');
          const fullPath = path.join(yearPath, fileName);
          const fileContents = fs.readFileSync(fullPath, 'utf8');
          const { data } = matter(fileContents);
          
          articles.push({
            slug,
            title: data.title,
            author: data.author,
            coAuthors: data.coAuthors,
            date: data.date,
            volume: data.volume,
            issue: data.issue,
            abstract: data.abstract,
            keywords: data.keywords,
            coverImage: data.coverImage,
            featured: data.featured,
            content: '',
          });
        }
      });
    }
  });
  
  return articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost> {
  const fullPath = path.join(blogDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  
  const processedContent = await remark().use(html).process(content);
  const contentHtml = processedContent.toString();

  return {
    slug,
    title: data.title,
    author: data.author,
    date: data.date,
    category: data.category,
    tags: data.tags,
    excerpt: data.excerpt,
    coverImage: data.coverImage,
    content: contentHtml,
  };
}

export function getAllBlogPosts(): BlogPost[] {
  const files = fs.readdirSync(blogDirectory);
  const posts = files
    .filter(fileName => fileName.endsWith('.md'))
    .map(fileName => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(blogDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data } = matter(fileContents);
      
      return {
        slug,
        title: data.title,
        author: data.author,
        date: data.date,
        category: data.category,
        tags: data.tags,
        excerpt: data.excerpt,
        coverImage: data.coverImage,
        content: '',
      };
    });
  
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getAllIssues(): Issue[] {
  const files = fs.readdirSync(issuesDirectory);
  const issues = files
    .filter(fileName => fileName.endsWith('.json'))
    .map(fileName => {
      const fullPath = path.join(issuesDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      return JSON.parse(fileContents) as Issue;
    });
  
  return issues.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getFeaturedArticles(): Article[] {
  return getAllArticles().filter(article => article.featured).slice(0, 5);
}

export function getRecentBlogPosts(limit: number = 4): BlogPost[] {
  return getAllBlogPosts().slice(0, limit);
}