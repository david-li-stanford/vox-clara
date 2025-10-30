import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Calendar, User, Tag } from 'lucide-react';
import { getArticleBySlug, getAllArticles } from '@/lib/api';
import { formatDate } from '@/lib/utils';

interface ArticlePageProps {
  params: {
    year: string;
    slug: string;
  };
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  try {
    const article = await getArticleBySlug(params.year, params.slug);
    return {
      title: `${article.title} - Vox Clara`,
      description: article.abstract,
      keywords: article.keywords,
      authors: [{ name: article.author }],
    };
  } catch (error) {
    return {
      title: 'Article Not Found - Vox Clara',
    };
  }
}

export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((article) => ({
    year: new Date(article.date).getFullYear().toString(),
    slug: article.slug,
  }));
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  try {
    const article = await getArticleBySlug(params.year, params.slug);

    return (
      <div className="bg-white">
        <div className="mx-auto max-w-text px-6 py-16 lg:px-8 lg:py-24">
          {/* Back Link */}
          <div className="mb-8">
            <Link
              href="/issues"
              className="inline-flex items-center text-sm font-medium text-sage hover:text-charcoal transition-colors"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Issues
            </Link>
          </div>

          {/* Article Header */}
          <header className="mb-12">
            <div className="mb-6">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-sage/10 text-sage">
                Volume {article.volume}, Issue {article.issue}
              </span>
            </div>
            
            <h1 className="text-4xl font-serif font-bold tracking-tight text-charcoal sm:text-5xl mb-6">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-6">
              <div className="flex items-center">
                <User className="mr-2 h-4 w-4" />
                <span>{article.author}</span>
                {article.coAuthors && article.coAuthors.length > 0 && (
                  <span>, {article.coAuthors.join(', ')}</span>
                )}
              </div>
              <div className="flex items-center">
                <Calendar className="mr-2 h-4 w-4" />
                <time dateTime={article.date}>{formatDate(article.date)}</time>
              </div>
            </div>

            {/* Abstract */}
            <div className="bg-cream rounded-lg p-6 mb-8">
              <h2 className="text-lg font-serif font-medium text-charcoal mb-3">Abstract</h2>
              <p className="text-gray-700 leading-relaxed">{article.abstract}</p>
            </div>

            {/* Keywords */}
            {article.keywords && article.keywords.length > 0 && (
              <div className="flex items-center flex-wrap gap-2">
                <Tag className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-500 mr-2">Keywords:</span>
                {article.keywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            )}
          </header>

          {/* Article Content */}
          <div 
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Article Footer */}
          <footer className="mt-12 pt-8 border-t border-gray-200">
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-4">
                Published in Volume {article.volume}, Issue {article.issue} • {formatDate(article.date)}
              </p>
              <div className="flex justify-center space-x-4">
                <Link
                  href="/issues"
                  className="text-sm font-medium text-sage hover:text-charcoal transition-colors"
                >
                  Browse More Articles
                </Link>
                <span className="text-gray-300">•</span>
                <Link
                  href="/submit"
                  className="text-sm font-medium text-sage hover:text-charcoal transition-colors"
                >
                  Submit Your Work
                </Link>
              </div>
            </div>
          </footer>
        </div>
      </div>
    );
  } catch (error) {
    notFound();
  }
}