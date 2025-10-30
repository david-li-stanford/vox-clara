# Vox Clara Website - Product Requirements Document

**Version**: 1.0  
**Last Updated**: October 27, 2025  
**Project Owner**: [Your Name]

---

## Executive Summary

Vox Clara is a student journal of Christian thought that requires a modern, maintainable web presence. This document outlines the technical specifications and functional requirements for building a static website that showcases published works, maintains an archive of past issues, and provides a platform for informal blog content.

---

## Project Goals

### Primary Objectives
1. Create an aesthetically appealing platform that reflects the journal's academic and spiritual mission
2. Enable easy content management for non-technical team members
3. Maintain a searchable archive of all published issues and articles
4. Provide a blog platform for less formal thought pieces
5. Deploy to a custom domain with reliable uptime

### Success Metrics
- Website loads in under 2 seconds
- Content updates deployable within 5 minutes
- Mobile-responsive on all major devices
- 99.9% uptime through hosting provider
- Zero cost for hosting (domain cost only)

---

## Tech Stack

### Core Framework
**Next.js 14+ (App Router)**
- Static Site Generation (SSG) for optimal performance
- Built-in image optimization
- File-based routing
- React-based for component reusability
- TypeScript support for type safety

### Content Management
**Markdown/MDX**
- Articles and blog posts stored as `.md` or `.mdx` files
- Frontmatter for metadata (title, author, date, tags, etc.)
- Version controlled alongside code
- Optional: Integrate Contentlayer or next-mdx-remote for enhanced processing

### Styling
**Tailwind CSS**
- Utility-first CSS framework
- Responsive design out of the box
- Easy theming and customization
- Smaller bundle sizes with purging

### Additional Libraries
- **gray-matter**: Parse frontmatter from Markdown files
- **remark/rehype**: Markdown processing and syntax highlighting
- **date-fns**: Date formatting and manipulation
- **Lucide React**: Icon library

### Version Control & Repository
**GitHub**
- Source code management
- Collaboration platform for team
- CI/CD integration with hosting

### Hosting & Deployment
**Vercel** (Primary recommendation)
- Free tier for static sites
- Automatic deployments from GitHub
- Built-in CDN for global performance
- Preview deployments for every pull request
- Custom domain support

**Alternative**: Netlify (similar features)

### Domain
- Purchase from Namecheap, Cloudflare, or Google Domains
- Estimated cost: $10-15/year for `.com` domain
- Configure DNS to point to Vercel/Netlify

### Development Tools
- **Node.js** 18+ and npm/yarn
- **VS Code** (recommended IDE)
- **ESLint & Prettier**: Code formatting and linting
- **Git**: Version control

---

## Information Architecture

### Site Structure

```
voxclara.com/
├── Home (/)
├── About (/about)
│   ├── Mission & Vision
│   ├── History
│   └── Contact
├── Team (/team)
│   ├── Editorial Board
│   ├── Staff Writers
│   └── Alumni Contributors
├── Issues (/issues)
│   ├── Current Issue
│   ├── Archive (filterable by year, volume)
│   └── Individual Article Pages (/issues/[year]/[slug])
├── Blog (/blog)
│   ├── Blog Archive (paginated)
│   ├── Category/Tag Filtering
│   └── Individual Blog Posts (/blog/[slug])
├── Submit (/submit)
│   ├── Submission Guidelines
│   ├── Writing Guide
│   └── Formatting Requirements
└── Search (global search functionality)
```

### Content Types

#### 1. Static Pages
- About, Team, Contact, Submission Guidelines
- Stored as React components or MDX files
- Rarely updated content

#### 2. Journal Articles
- Academic pieces published in official issues
- Metadata: title, author(s), abstract, keywords, publication date, volume, issue number
- Full-text content with academic formatting
- PDF download option (optional)

#### 3. Blog Posts
- Informal thought pieces, announcements, reflections
- Metadata: title, author, date, tags, category
- Less formal tone and structure
- Comments/engagement features (future consideration)

#### 4. Issues (Collections)
- Grouping of articles by publication cycle
- Metadata: volume number, issue number, publication date, theme, cover image
- Table of contents linking to individual articles

---

## Functional Requirements

### FR-1: Homepage
**Priority**: High

**Requirements**:
- Hero section with journal name, tagline, and mission statement
- Featured article carousel or spotlight (3-5 articles)
- Latest issue preview with cover image
- Call-to-action for submissions
- Recent blog posts preview (3-4 posts)
- Footer with social links and contact info

### FR-2: Issues Archive
**Priority**: High

**Requirements**:
- Grid/list view of all published issues
- Filter by year and volume
- Each issue card displays: cover image, volume/issue number, publication date, theme
- Click through to issue detail page showing table of contents
- Individual article pages with full text
- Breadcrumb navigation

### FR-3: Blog Section
**Priority**: High

**Requirements**:
- Reverse chronological listing of blog posts
- Pagination (10-15 posts per page)
- Filter by category and tags
- Search functionality
- Individual post pages with author bio
- Related posts suggestions

### FR-4: Team Pages
**Priority**: Medium

**Requirements**:
- Grid layout of team members with photos
- Role/title display (Editor-in-Chief, Managing Editor, etc.)
- Short bio for each member
- Contact links (email, LinkedIn optional)
- Separate sections for current team and alumni

### FR-5: Submission System
**Priority**: Medium

**Requirements**:
- Clear submission guidelines page
- Writing style guide with examples
- Formatting requirements (citations, footnotes)
- Submission deadlines and process timeline
- Contact form or email for submissions (Phase 1: email link)

### FR-6: Search Functionality
**Priority**: Low (Phase 2)

**Requirements**:
- Global site search
- Search across articles, blog posts, and static pages
- Filter search results by content type
- Highlight search terms in results

### FR-7: Responsive Design
**Priority**: High

**Requirements**:
- Mobile-first design approach
- Breakpoints: mobile (< 640px), tablet (640-1024px), desktop (> 1024px)
- Touch-friendly navigation on mobile
- Readable typography on all screen sizes

### FR-8: SEO & Performance
**Priority**: High

**Requirements**:
- Meta tags for all pages (title, description, Open Graph)
- Semantic HTML structure
- Image optimization (WebP format, lazy loading)
- Sitemap generation
- Lighthouse score > 90 on all metrics

---

## Non-Functional Requirements

### Performance
- Initial page load < 2 seconds on 4G connection
- Time to Interactive (TTI) < 3 seconds
- First Contentful Paint (FCP) < 1.5 seconds

### Accessibility
- WCAG 2.1 Level AA compliance
- Keyboard navigation support
- Screen reader compatibility
- Sufficient color contrast ratios

### Security
- HTTPS enforced
- No exposed API keys or secrets
- Content Security Policy headers
- Regular dependency updates

### Browser Support
- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

### Maintainability
- Clear code documentation
- Component-based architecture
- Consistent naming conventions
- README with setup instructions

---

## Content Management Workflow

### Adding New Content

#### For Journal Articles:
1. Create new Markdown file in `/content/articles/[year]/`
2. Add frontmatter with metadata
3. Write article content in Markdown
4. (Optional) Add images to `/public/images/articles/`
5. Commit changes to GitHub
6. Push to main branch
7. Vercel auto-deploys (30-60 seconds)
8. Verify article appears on live site

#### For Blog Posts:
1. Create new Markdown file in `/content/blog/`
2. Add frontmatter with metadata
3. Write post content in Markdown
4. Commit and push to GitHub
5. Auto-deployment via Vercel

#### For Static Page Updates:
1. Edit component file or MDX file
2. Commit and push changes
3. Auto-deployment via Vercel

### Optional CMS Integration (Phase 2)
- **Tina CMS** or **Decap CMS** for GUI-based editing
- Git-backed, no separate database needed
- Allows non-technical editors to update content
- Preview changes before publishing

---

## File Structure

```
vox-clara/
├── app/
│   ├── page.tsx                 # Homepage
│   ├── layout.tsx               # Root layout
│   ├── about/
│   │   └── page.tsx
│   ├── team/
│   │   └── page.tsx
│   ├── issues/
│   │   ├── page.tsx             # Issues archive
│   │   └── [year]/
│   │       └── [slug]/
│   │           └── page.tsx     # Individual article
│   ├── blog/
│   │   ├── page.tsx             # Blog archive
│   │   └── [slug]/
│   │       └── page.tsx         # Individual post
│   └── submit/
│       └── page.tsx
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── ArticleCard.tsx
│   ├── BlogPostCard.tsx
│   └── ...
├── content/
│   ├── articles/
│   │   ├── 2024/
│   │   │   ├── article-1.md
│   │   │   └── article-2.md
│   │   └── 2025/
│   ├── blog/
│   │   ├── post-1.md
│   │   └── post-2.md
│   └── issues/
│       ├── 2024-spring.json
│       └── 2024-fall.json
├── public/
│   ├── images/
│   │   ├── covers/
│   │   ├── team/
│   │   └── blog/
│   └── favicon.ico
├── lib/
│   ├── api.ts                   # Content fetching functions
│   ├── markdown.ts              # Markdown processing
│   └── utils.ts
├── styles/
│   └── globals.css
├── types/
│   └── index.ts
├── .env.local
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
├── package.json
└── README.md
```

---

## Data Models

### Article Frontmatter
```yaml
---
title: "The Nature of Divine Grace"
author: "Jane Smith"
coAuthors: ["John Doe"] # optional
date: "2024-09-15"
volume: 5
issue: 2
abstract: "This article explores..."
keywords: ["grace", "theology", "soteriology"]
coverImage: "/images/articles/divine-grace.jpg" # optional
featured: true # for homepage display
---
```

### Blog Post Frontmatter
```yaml
---
title: "Reflections on Lent"
author: "Editor Team"
date: "2024-03-01"
category: "Reflections"
tags: ["liturgical calendar", "spiritual disciplines", "lent"]
excerpt: "As we enter the Lenten season..."
coverImage: "/images/blog/lent-2024.jpg" # optional
---
```

### Issue Metadata (JSON)
```json
{
  "volume": 5,
  "issue": 2,
  "title": "Faith and Reason",
  "date": "2024-09-15",
  "coverImage": "/images/covers/vol5-issue2.jpg",
  "theme": "Exploring the intersection of faith and rational thought",
  "articles": [
    "2024/divine-grace",
    "2024/aquinas-modern-world"
  ]
}
```

---

## Design Guidelines

### Design Philosophy
**Calm, Contemplative, & Simple**
- Prioritize readability and focus
- Minimize visual noise and distractions
- Create space for reflection through generous whitespace
- Let content be the hero

### Visual Identity
- **Color Palette** (Simple & Restrained): 
  - **Primary**: Soft charcoal or warm gray (`#4A4A4A` or `#5B5B5B`)
    - For primary text and headings
  - **Secondary**: Muted sage green or soft blue-gray (`#8B9A8B` or `#7D8A96`)
    - For accents, links, and highlights
  - **Background**: Off-white or cream (`#FAFAF8` or `#F8F7F4`)
    - Softer than pure white, easier on eyes
  - **Surface**: Pure white (`#FFFFFF`)
    - For cards and elevated content
  - **Text**: Dark gray (`#2D2D2D`)
    - Slightly softer than black for comfortable reading
  
  **Color Usage Philosophy**:
  - Use only 2-3 colors throughout the site
  - Rely on typography hierarchy rather than color for emphasis
  - Avoid bright, saturated colors
  - No gradients or color transitions
  
- **Typography**:
  - **Headings**: Clean serif font (e.g., Lora, Crimson Text, or even Source Serif)
    - Establishes academic credibility without being stuffy
  - **Body**: Highly readable sans-serif (e.g., Inter, IBM Plex Sans, or system fonts)
    - Comfortable for long-form reading
  - **Size Scale**: Clear hierarchy (e.g., 3xl → 2xl → xl → lg → base)
  - **Line Height**: Generous spacing (1.7-1.8 for body text)
  - **Line Length**: Max 65-75 characters per line for optimal readability

- **Spacing & Layout**:
  - **Whitespace**: Liberal use of padding and margins
  - **Breathing room**: Minimum 24-32px between major sections
  - **Max width**: Content containers capped at 1200px, text at 680-720px
  - **Grid**: Simple 12-column grid, mostly using 8-10 columns for content

- **Imagery**:
  - Minimal, purposeful use of images
  - Black and white or desaturated photography preferred
  - Simple, abstract illustrations if needed
  - No busy patterns or textures
  - Issue cover art: clean, typographic designs preferred
  - All images should feel contemplative, not promotional

### UI Components
- **Navigation**: 
  - Simple horizontal menu with clear labels
  - Minimal hover effects (subtle underline or color shift)
  - No dropdowns in initial version (keep it flat)
  
- **Cards**: 
  - Subtle borders (`1px solid #E5E5E5`) rather than shadows
  - Minimal padding (24-32px)
  - No hover effects beyond subtle border color change
  
- **Buttons**: 
  - Text-based with subtle borders
  - No filled/solid buttons (except primary CTA)
  - Rounded corners (4-6px, not fully rounded)
  
- **Typography Elements**:
  - Pull quotes in slightly larger, lighter text
  - Simple horizontal rules for section breaks
  - No decorative elements or flourishes
  
- **Interactions**:
  - No animations except subtle fades (200-300ms)
  - Focus states clearly visible for accessibility
  - Hover states minimal and tasteful
  
- **Forms** (if needed):
  - Simple outlined inputs
  - Clear labels above fields
  - Plenty of padding for touch targets

### Design Inspiration & Reference
**Visual References for Calm Aesthetic:**
- [Monocle Magazine](https://monocle.com/) - Clean typography, generous whitespace
- [The Marginalian](https://www.themarginalian.org/) - Text-focused, minimal design
- [Aeon](https://aeon.co/) - Calm, reading-focused interface
- [Stripe Press](https://press.stripe.com/) - Simple, elegant, restrained
- [IA Writer](https://ia.net/) - Extreme minimalism and focus

**Avoid:**
- Busy academic journal designs with too many elements
- Colorful, modern "startup" aesthetics
- Heavy use of images or visual effects
- Complex navigation structures

---

## Development Phases

### Phase 1: MVP (4-6 weeks)
**Goal**: Launch basic functional website

**Deliverables**:
- Next.js project setup with TypeScript and Tailwind
- Homepage with basic layout
- Static pages (About, Team, Submit)
- Issues archive with 2-3 sample issues
- Individual article pages
- Blog section with 3-5 sample posts
- Responsive design
- Deploy to Vercel with custom domain

**Success Criteria**:
- All core pages accessible
- Content readable and properly formatted
- Mobile responsive
- Live on custom domain

### Phase 2: Enhanced Features (2-3 weeks)
**Goal**: Improve user experience and discoverability

**Deliverables**:
- Search functionality
- Category/tag filtering for blog
- Issue filtering by year/volume
- Related articles/posts suggestions
- Newsletter signup form (Mailchimp/Substack integration)
- Social sharing buttons
- Analytics integration (Google Analytics or Plausible)

### Phase 3: Content Management (2-4 weeks)
**Goal**: Streamline content updates for non-technical users

**Deliverables**:
- Tina CMS or Decap CMS integration
- Visual editor for Markdown content
- Media library for image management
- Editorial workflow (draft/review/publish)
- Multi-user authentication for editors

### Phase 4: Community Features (Future)
**Goal**: Increase engagement and interactivity

**Potential Features**:
- Comment system (Disqus, Giscus, or custom)
- Reader favorites/bookmarks
- Article recommendations
- Author profiles with publication history
- RSS feed for blog and articles
- Podcast integration (if applicable)

---

## Deployment & Operations

### Initial Deployment Steps
1. Create GitHub repository
2. Develop locally and commit code
3. Connect repository to Vercel
4. Configure build settings (Next.js auto-detected)
5. Add environment variables (if any)
6. Deploy to production
7. Purchase domain name
8. Configure DNS records to point to Vercel
9. Enable HTTPS (automatic with Vercel)
10. Test all functionality on live site

### Ongoing Maintenance
- **Content Updates**: Push changes to GitHub main branch
- **Dependency Updates**: Monthly check for library updates
- **Security Patches**: Apply critical updates immediately
- **Monitoring**: Check Vercel analytics for errors
- **Backups**: Git history serves as backup; export content quarterly

### Costs
- **Hosting**: $0/month (Vercel free tier)
- **Domain**: ~$12/year
- **Total Year 1**: ~$12
- **Ongoing Annual**: ~$12 (domain renewal only)

---

## Risk Assessment

### Technical Risks

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Build failures | Low | Medium | Set up build preview in Vercel; test locally before pushing |
| Content formatting errors | Medium | Low | Create templates and examples; use linters |
| Image file size issues | Medium | Medium | Use Next.js Image component for automatic optimization |
| Search performance at scale | Low | Medium | Implement client-side search initially; migrate to dedicated search service if needed |

### Operational Risks

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Team turnover (knowledge loss) | High | High | Comprehensive documentation; simple architecture; video tutorials |
| Broken links over time | Medium | Low | Automated link checking in CI/CD |
| Domain expiration | Low | High | Set auto-renewal; calendar reminders |
| Hosting provider changes | Low | Medium | Static site easily portable; keep export scripts |

---

## Success Criteria & KPIs

### Launch Criteria
- [ ] All Phase 1 deliverables complete
- [ ] Site accessible at custom domain
- [ ] Mobile responsive (tested on iOS and Android)
- [ ] Lighthouse score > 85 on all metrics
- [ ] At least 5 articles and 3 blog posts published
- [ ] Team page populated with current members
- [ ] Submission guidelines finalized

### Post-Launch Metrics (6 months)
- **Traffic**: 500+ monthly visitors
- **Engagement**: Average 2+ pages per session
- **Performance**: <2s page load time maintained
- **Content**: 10+ new articles published
- **Uptime**: 99.9% availability
- **User Feedback**: Positive feedback from editorial team on content management workflow

---

## Team & Responsibilities

### Roles Needed
- **Project Lead**: Overall vision, stakeholder communication
- **Developer**: Build and maintain website (1-2 people)
- **Content Manager**: Coordinate article publishing
- **Designer** (optional): UI/UX design, branding
- **Editors**: Create and review content

### Training Requirements
- Content editors: 30-minute training on Markdown basics and Git workflow
- Visual reference guide for common formatting
- Video walkthrough of deployment process

---

## Future Considerations

### Potential Enhancements
- Multi-language support (if international audience grows)
- Audio versions of articles (accessibility)
- Interactive elements (embedded polls, quizzes)
- Member-only content section
- Integration with academic citation managers
- API for third-party integrations
- Mobile app (Progressive Web App)

### Scalability
- Current architecture supports 100s of articles without performance issues
- If traffic exceeds 100k monthly visitors, consider CDN optimization
- Database migration only needed if adding user accounts or real-time features

---

## Appendix

### Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Markdown Guide](https://www.markdownguide.org/)
- [Vercel Deployment Guide](https://vercel.com/docs)

### Example Sites for Reference
- [The Gospel Coalition](https://www.thegospelcoalition.org/)
- [Mere Orthodoxy](https://mereorthodoxy.com/)
- [Comment Magazine](https://comment.org/)

### Open Questions
- [ ] Preferred domain name (voxclara.com availability?)
- [ ] Editorial calendar and publication frequency?
- [ ] Existing brand assets (logo, colors)?
- [ ] Preferred submission method (email vs. form)?
- [ ] Archive: How many past issues exist?

---

**Document Status**: Draft for Review  
**Next Steps**: Review with team, finalize requirements, begin Phase 1 development