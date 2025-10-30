# Vox Clara - Student Journal Website

A modern, static website for Vox Clara, Stanford's student journal of Christian thought. Built with Next.js 14, TypeScript, and Tailwind CSS.

## 🎯 Project Overview

Vox Clara ("Clear Voice" in Latin) is a platform where students can publish academic articles and reflective blog posts exploring Christian thought. The website features:

- **Academic Articles**: Peer-reviewed articles organized by publication issues
- **Blog Posts**: Informal reflections and commentary 
- **Static Pages**: About, Team, and Submission information
- **Content Management**: Markdown-based content with frontmatter metadata
- **Responsive Design**: Mobile-first approach using Tailwind CSS
- **SEO Optimized**: Automatic sitemaps, meta tags, and structured data

## 🏗️ Architecture Overview

This is a **static site** built with Next.js 14's App Router. Content is stored as Markdown files and processed at build time to generate static HTML pages.

### Tech Stack
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS with custom design system
- **Content**: Markdown files with frontmatter metadata
- **Deployment**: Optimized for Vercel (but portable to any static host)

### Design Philosophy
The site follows a **calm, contemplative aesthetic** with:
- Clean typography (Lora serif for headings, Inter sans-serif for body)
- Muted color palette (charcoal, sage green, cream)
- Generous whitespace and readable line lengths
- Minimal visual effects and distractions

## 📁 Project Structure

```
vox-clara/
├── 📱 app/                    # Next.js App Router pages
│   ├── page.tsx              # Homepage with hero and featured content
│   ├── layout.tsx            # Root layout with header/footer
│   ├── globals.css           # Global styles and typography
│   ├── 📄 about/page.tsx     # Static about page
│   ├── 👥 team/page.tsx      # Team members page
│   ├── 📝 submit/page.tsx    # Submission guidelines
│   ├── 📚 issues/            # Academic articles section
│   │   ├── page.tsx         # Issues archive listing
│   │   └── [year]/[slug]/   # Individual article pages
│   ├── 📖 blog/             # Blog section
│   │   ├── page.tsx         # Blog archive listing
│   │   └── [slug]/          # Individual blog posts
│   ├── sitemap.ts           # Auto-generated sitemap
│   ├── robots.ts            # SEO robots.txt
│   └── not-found.tsx        # 404 page
├── 🧩 components/           # Reusable React components
│   ├── Header.tsx           # Navigation with mobile menu
│   ├── Footer.tsx           # Site footer
│   ├── ArticleCard.tsx      # Academic article preview cards
│   ├── BlogPostCard.tsx     # Blog post preview cards
│   └── IssueCard.tsx        # Journal issue preview cards
├── 📝 content/              # Markdown content files
│   ├── articles/            # Academic articles
│   │   └── 2024/           # Organized by year
│   │       ├── divine-grace.md
│   │       └── aquinas-modern-world.md
│   ├── blog/               # Blog posts
│   │   ├── welcome-to-vox-clara.md
│   │   ├── faith-and-reason.md
│   │   └── reading-in-advent.md
│   └── issues/             # Issue metadata (JSON)
│       └── 2024-fall.json
├── 🔧 lib/                 # Utility functions
│   ├── api.ts             # Content fetching and processing
│   └── utils.ts           # Helper functions (dates, formatting)
├── 📱 public/             # Static assets
│   ├── images/           # Images organized by type
│   │   ├── covers/      # Issue cover images
│   │   ├── team/        # Team member photos
│   │   ├── blog/        # Blog post images
│   │   └── articles/    # Article images
│   └── favicon.ico
├── 🎨 styles/             # Additional styles
├── 🔷 types/              # TypeScript type definitions
│   └── index.ts          # Content types (Article, BlogPost, etc.)
└── ⚙️ Configuration files
    ├── next.config.js    # Next.js configuration
    ├── tailwind.config.js # Tailwind CSS customization
    ├── tsconfig.json     # TypeScript configuration
    └── package.json      # Dependencies and scripts
```

## 🧩 Key Components Explained

### 📱 Pages (app/ directory)

**Homepage (`app/page.tsx`)**
- Hero section with journal tagline
- Featured articles carousel
- Recent blog posts preview
- Call-to-action for submissions

**Issues Section (`app/issues/`)**
- Archive page listing all published issues
- Dynamic routes for individual articles (`[year]/[slug]`)
- Each article shows metadata, abstract, and full content

**Blog Section (`app/blog/`)**
- Archive page with category filtering
- Dynamic routes for individual posts (`[slug]`)
- Less formal content with tags and categories

**Static Pages**
- About: Mission, vision, and history
- Team: Editorial board and staff writers
- Submit: Guidelines and submission process

### 🧩 Components (components/ directory)

**Header.tsx**
- Responsive navigation with mobile hamburger menu
- Site logo and main navigation links
- Uses Lucide React icons

**Card Components**
- `ArticleCard`: Displays academic article previews with volume/issue info
- `BlogPostCard`: Shows blog post previews with categories and tags
- `IssueCard`: Represents journal issues with themes and article counts

### 📝 Content Management (content/ directory)

**Article Structure**
```markdown
---
title: "Article Title"
author: "Author Name"
date: "2024-01-01"
volume: 1
issue: 1
abstract: "Brief description..."
keywords: ["theology", "philosophy"]
featured: true
---

# Article content in Markdown...
```

**Blog Post Structure**
```markdown
---
title: "Post Title"
author: "Author Name"
date: "2024-01-01"
category: "Reflections"
tags: ["faith", "reason"]
excerpt: "Brief excerpt..."
---

# Post content in Markdown...
```

**Issue Metadata (JSON)**
```json
{
  "volume": 1,
  "issue": 1,
  "title": "Issue Theme",
  "date": "2024-01-01",
  "coverImage": "/images/covers/vol1-issue1.jpg",
  "theme": "Description of issue theme",
  "articles": ["2024/article-slug"]
}
```

### 🔧 Utilities (lib/ directory)

**api.ts**
- `getAllArticles()`: Fetches all articles with metadata
- `getArticleBySlug()`: Gets single article with processed content
- `getAllBlogPosts()`: Fetches all blog posts
- `getBlogPostBySlug()`: Gets single blog post with content
- `getFeaturedArticles()`: Gets articles marked as featured
- Content processing using `gray-matter` and `remark`

**utils.ts**
- Date formatting functions using `date-fns`
- CSS class name utilities
- Slug generation helpers

## 🎨 Styling System

The site uses a custom Tailwind configuration with:

**Colors**
- `charcoal`: #4A4A4A (primary text, headings)
- `sage`: #8B9A8B (accents, links, highlights)
- `cream`: #F8F7F4 (section backgrounds)
- `off-white`: #FAFAF8 (main background)
- `text-dark`: #2D2D2D (body text)

**Typography**
- Headings: Lora serif font for academic credibility
- Body: Inter sans-serif for readability
- Generous line heights (1.7-1.8) for comfortable reading

**Layout**
- Max content width: 1200px
- Text max width: 720px for optimal reading
- Mobile-first responsive design
- Consistent spacing using Tailwind's scale

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Git

### Installation
```bash
# Clone the repository
git clone https://github.com/your-username/vox-clara.git
cd vox-clara

# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

### Adding Content

**New Article:**
1. Create `content/articles/[year]/[slug].md`
2. Add frontmatter with required fields
3. Write content in Markdown
4. Rebuild site (`npm run build`)

**New Blog Post:**
1. Create `content/blog/[slug].md`
2. Add frontmatter with required fields
3. Write content in Markdown
4. Rebuild site (`npm run build`)

## 📈 Performance & SEO

**Static Generation**
- All pages pre-rendered at build time
- No client-side JavaScript for content rendering
- Fast loading and excellent SEO

**SEO Features**
- Automatic sitemap generation (`/sitemap.xml`)
- Robots.txt configuration
- Meta tags for all pages
- Open Graph and Twitter Card support
- Structured data for articles

**Performance Optimizations**
- Image optimization through Next.js
- CSS purging via Tailwind
- Bundle optimization
- Static asset caching

## 🚀 Deployment

**Vercel (Recommended)**
1. Connect GitHub repository to Vercel
2. Set environment variables if needed
3. Deploy automatically on push to main

**Other Platforms**
- The site exports as static files (`npm run build`)
- Can be deployed to Netlify, GitHub Pages, or any static host
- No server-side requirements

## 🔧 Configuration

**Environment Variables**
```bash
# .env.local
NEXT_PUBLIC_BASE_URL=https://voxclara.com
```

**Key Configuration Files**
- `next.config.js`: Next.js settings
- `tailwind.config.js`: Design system customization
- `vercel.json`: Deployment and security headers

## 📚 Content Types & Workflows

**Academic Articles**
- Peer-reviewed scholarly content
- Organized by publication volumes and issues
- Rich metadata including abstracts and keywords
- Academic citation formatting support

**Blog Posts**
- Informal reflections and commentary
- Categorized and tagged for easy discovery
- Author bios and related post suggestions
- More conversational tone

**Editorial Workflow**
1. Content submitted as Markdown files
2. Editorial review process
3. Publication through Git commits
4. Automatic deployment to live site

## 🎯 Key Features

**Content Discovery**
- Featured articles on homepage
- Issue-based organization for academic content
- Category and tag filtering for blog posts
- Search-friendly URLs and metadata

**User Experience**
- Fast loading times
- Mobile-responsive design
- Accessible navigation
- Print-friendly article layouts

**Content Management**
- Version-controlled content through Git
- Simple Markdown editing workflow
- Flexible metadata system
- Easy backup and migration
