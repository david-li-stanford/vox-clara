import Link from 'next/link';
import { Article } from '@/types';
import { formatDate } from '@/lib/utils';

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="bg-white rounded-lg border border-gray-200 p-6 hover:border-sage transition-colors">
      <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
        <span>Vol. {article.volume}, Issue {article.issue}</span>
        <time dateTime={article.date}>{formatDate(article.date)}</time>
      </div>
      
      <h3 className="text-xl font-serif font-medium text-charcoal mb-3">
        <Link 
          href={`/issues/${new Date(article.date).getFullYear()}/${article.slug}`}
          className="hover:text-sage transition-colors"
        >
          {article.title}
        </Link>
      </h3>
      
      <p className="text-gray-600 mb-4 line-clamp-3">
        {article.abstract}
      </p>
      
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">by {article.author}</span>
        {article.keywords && article.keywords.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {article.keywords.slice(0, 3).map((keyword) => (
              <span
                key={keyword}
                className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800"
              >
                {keyword}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}