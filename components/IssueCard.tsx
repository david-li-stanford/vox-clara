import Link from 'next/link';
import { Issue } from '@/types';
import { formatDateShort } from '@/lib/utils';

interface IssueCardProps {
  issue: Issue;
}

export default function IssueCard({ issue }: IssueCardProps) {
  return (
    <article className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:border-sage transition-colors">
      <div className="aspect-[3/4] bg-gradient-to-br from-cream to-sage/20 flex items-center justify-center">
        <div className="text-center p-6">
          <h3 className="text-xl font-serif font-semibold text-charcoal mb-2">
            Volume {issue.volume}, Issue {issue.issue}
          </h3>
          <p className="text-lg font-medium text-sage">{issue.title}</p>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
          <time dateTime={issue.date}>{formatDateShort(issue.date)}</time>
          <span>{issue.articles.length} articles</span>
        </div>
        
        <p className="text-gray-600 mb-4 line-clamp-2">
          {issue.theme}
        </p>
        
        <Link
          href={`/issues?volume=${issue.volume}&issue=${issue.issue}`}
          className="inline-flex items-center text-sm font-medium text-sage hover:text-charcoal transition-colors"
        >
          View Issue
          <span className="ml-1">→</span>
        </Link>
      </div>
    </article>
  );
}