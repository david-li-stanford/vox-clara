import Link from 'next/link';
import { BlogPost } from '@/types';
import { formatDate } from '@/lib/utils';

interface BlogPostCardProps {
  post: BlogPost;
}

export default function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <article className="bg-white rounded-lg border border-gray-200 p-6 hover:border-sage transition-colors">
      <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
        <span className="bg-sage/10 text-sage px-2 py-1 rounded-md text-xs font-medium">
          {post.category}
        </span>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </div>
      
      <h3 className="text-xl font-serif font-medium text-charcoal mb-3">
        <Link 
          href={`/blog/${post.slug}`}
          className="hover:text-sage transition-colors"
        >
          {post.title}
        </Link>
      </h3>
      
      <p className="text-gray-600 mb-4 line-clamp-3">
        {post.excerpt}
      </p>
      
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">by {post.author}</span>
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {post.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}