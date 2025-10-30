import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Calendar, User, Tag } from 'lucide-react';
import { getBlogPostBySlug, getAllBlogPosts, getRecentBlogPosts } from '@/lib/api';
import { formatDate } from '@/lib/utils';
import BlogPostCard from '@/components/BlogPostCard';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  try {
    const post = await getBlogPostBySlug(params.slug);
    return {
      title: `${post.title} - Vox Clara Blog`,
      description: post.excerpt,
      keywords: post.tags,
      authors: [{ name: post.author }],
    };
  } catch (error) {
    return {
      title: 'Post Not Found - Vox Clara',
    };
  }
}

export async function generateStaticParams() {
  const posts = getAllBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  try {
    const post = await getBlogPostBySlug(params.slug);
    const relatedPosts = getRecentBlogPosts(4).filter(p => p.slug !== post.slug);

    return (
      <div className="bg-white">
        <div className="mx-auto max-w-text px-6 py-16 lg:px-8 lg:py-24">
          {/* Back Link */}
          <div className="mb-8">
            <Link
              href="/blog"
              className="inline-flex items-center text-sm font-medium text-sage hover:text-charcoal transition-colors"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Link>
          </div>

          {/* Post Header */}
          <header className="mb-12">
            <div className="mb-6">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-sage/10 text-sage">
                {post.category}
              </span>
            </div>
            
            <h1 className="text-4xl font-serif font-bold tracking-tight text-charcoal sm:text-5xl mb-6">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6">
              <div className="flex items-center">
                <User className="mr-2 h-4 w-4" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="mr-2 h-4 w-4" />
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </div>
            </div>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="flex items-center flex-wrap gap-2">
                <Tag className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-500 mr-2">Tags:</span>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          {/* Post Content */}
          <div 
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Post Footer */}
          <footer className="mt-12 pt-8 border-t border-gray-200">
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-4">
                Published {formatDate(post.date)} in {post.category}
              </p>
              <div className="flex justify-center space-x-4">
                <Link
                  href="/blog"
                  className="text-sm font-medium text-sage hover:text-charcoal transition-colors"
                >
                  Read More Posts
                </Link>
                <span className="text-gray-300">•</span>
                <Link
                  href="/submit"
                  className="text-sm font-medium text-sage hover:text-charcoal transition-colors"
                >
                  Write for Us
                </Link>
              </div>
            </div>
          </footer>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="bg-cream py-16">
            <div className="mx-auto max-w-content px-6 lg:px-8">
              <h2 className="text-2xl font-serif font-semibold text-charcoal mb-8 text-center">
                Recent Reflections
              </h2>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {relatedPosts.slice(0, 3).map((relatedPost) => (
                  <BlogPostCard key={relatedPost.slug} post={relatedPost} />
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    );
  } catch (error) {
    notFound();
  }
}