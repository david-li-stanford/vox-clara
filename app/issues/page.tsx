import type { Metadata } from 'next';
import { getAllArticles, getAllIssues } from '@/lib/api';
import ArticleCard from '@/components/ArticleCard';
import IssueCard from '@/components/IssueCard';

export const metadata: Metadata = {
  title: 'Issues - Vox Clara',
  description: 'Browse all published issues of Vox Clara, featuring academic articles and scholarly research in Christian thought.',
};

export default function IssuesPage() {
  const issues = getAllIssues();
  const articles = getAllArticles();

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-content px-6 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h1 className="text-4xl font-serif font-bold tracking-tight text-charcoal sm:text-5xl">
            Published Issues
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Explore our archive of academic articles and scholarly research in Christian thought, 
            organized by publication volume and issue.
          </p>
        </div>

        {/* Issues Grid */}
        {issues.length > 0 ? (
          <section className="mb-16">
            <h2 className="text-2xl font-serif font-semibold text-charcoal mb-8 text-center">
              Browse by Issue
            </h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {issues.map((issue) => (
                <IssueCard 
                  key={`${issue.volume}-${issue.issue}`} 
                  issue={issue} 
                />
              ))}
            </div>
          </section>
        ) : null}

        {/* All Articles */}
        <section>
          <h2 className="text-2xl font-serif font-semibold text-charcoal mb-8 text-center">
            All Articles
          </h2>
          {articles.length > 0 ? (
            <div className="grid gap-8 lg:grid-cols-2">
              {articles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-cream rounded-lg">
              <h3 className="text-xl font-serif font-medium text-charcoal mb-4">
                No Articles Published Yet
              </h3>
              <p className="text-gray-600 mb-6">
                We&apos;re working on our first issue. Check back soon for published articles, 
                or consider submitting your own work.
              </p>
              <a
                href="/submit"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-sage hover:bg-sage/90 transition-colors"
              >
                Submit Your Work
              </a>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}