import type { Metadata } from 'next';
import { getAllBlogPosts } from '@/lib/api';
import BlogPostCard from '@/components/BlogPostCard';

export const metadata: Metadata = {
  title: 'Blog - Vox Clara',
  description: 'Read reflections, commentary, and ongoing conversations about faith, culture, and Christian thought.',
};

export default function BlogPage() {
  const posts = getAllBlogPosts();
  const categories = Array.from(new Set(posts.map(post => post.category)));

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-content px-6 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h1 className="text-4xl font-serif font-bold tracking-tight text-charcoal sm:text-5xl">
            Reflections & Commentary
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Ongoing conversations about faith, culture, and Christian thought. 
            Informal reflections and commentary from our community of writers.
          </p>
        </div>

        {/* Categories Filter */}
        {categories.length > 0 && (
          <div className="mb-12">
            <h2 className="text-lg font-medium text-charcoal mb-4">Browse by Category</h2>
            <div className="flex flex-wrap gap-2">
              <button className="px-4 py-2 text-sm font-medium text-white bg-sage rounded-md hover:bg-sage/90 transition-colors">
                All Posts
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  className="px-4 py-2 text-sm font-medium text-charcoal bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Blog Posts */}
        {posts.length > 0 ? (
          <div className="grid gap-8 lg:grid-cols-2">
            {posts.map((post) => (
              <BlogPostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-cream rounded-lg">
            <h3 className="text-xl font-serif font-medium text-charcoal mb-4">
              No Blog Posts Yet
            </h3>
            <p className="text-gray-600 mb-6">
              We&apos;re working on our first reflections and commentary pieces. 
              Check back soon, or consider contributing your own thoughts.
            </p>
            <a
              href="/submit"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-sage hover:bg-sage/90 transition-colors"
            >
              Submit a Reflection
            </a>
          </div>
        )}

        {/* Pagination would go here in a real implementation */}
      </div>
    </div>
  );
}