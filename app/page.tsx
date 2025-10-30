import Link from 'next/link';
import { getFeaturedArticles, getRecentBlogPosts } from '@/lib/api';
import ArticleCard from '@/components/ArticleCard';
import BlogPostCard from '@/components/BlogPostCard';

export default function HomePage() {
  const featuredArticles = getFeaturedArticles();
  const recentPosts = getRecentBlogPosts();

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-content px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-serif font-bold tracking-tight text-charcoal sm:text-6xl">
              Vox Clara
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Stanford's premiere student journal of Christian thought, exploring faith through academic inquiry, 
              thoughtful dialogue, and contemplative reflection.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/issues"
                className="rounded-md bg-sage px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-sage/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage transition-colors"
              >
                Explore Issues
              </Link>
              <Link
                href="/submit"
                className="text-sm font-semibold leading-6 text-charcoal hover:text-sage transition-colors"
              >
                Submit Your Work <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && (
        <section className="py-16 bg-cream">
          <div className="mx-auto max-w-content px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-serif font-bold tracking-tight text-charcoal sm:text-4xl">
                Featured Articles
              </h2>
              <p className="mt-4 text-lg leading-8 text-gray-600">
                Discover our most impactful and thought-provoking pieces
              </p>
            </div>
            <div className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
              {featuredArticles.slice(0, 3).map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link
                href="/issues"
                className="text-sm font-semibold leading-6 text-sage hover:text-charcoal transition-colors"
              >
                View all articles <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Recent Blog Posts */}
      {recentPosts.length > 0 && (
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-content px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-serif font-bold tracking-tight text-charcoal sm:text-4xl">
                Recent Reflections
              </h2>
              <p className="mt-4 text-lg leading-8 text-gray-600">
                Informal thoughts, announcements, and ongoing conversations
              </p>
            </div>
            <div className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-2">
              {recentPosts.slice(0, 4).map((post) => (
                <BlogPostCard key={post.slug} post={post} />
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link
                href="/blog"
                className="text-sm font-semibold leading-6 text-sage hover:text-charcoal transition-colors"
              >
                Read our blog <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Call to Action */}
      <section className="bg-cream py-16">
        <div className="mx-auto max-w-content px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-serif font-bold tracking-tight text-charcoal sm:text-4xl">
              Join the Conversation
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              We welcome submissions from students exploring the intersection of faith, 
              reason, and contemporary culture.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/submit"
                className="rounded-md bg-charcoal px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-charcoal/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal transition-colors"
              >
                Submit Your Work
              </Link>
              <Link
                href="/about"
                className="text-sm font-semibold leading-6 text-charcoal hover:text-sage transition-colors"
              >
                Learn more about us <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}