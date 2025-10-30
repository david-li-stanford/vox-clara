import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-content px-6 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-serif font-bold tracking-tight text-charcoal sm:text-5xl">
            Page Not Found
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Sorry, we couldn&apos;t find the page you&apos;re looking for. It may have been moved, 
            deleted, or you may have entered the URL incorrectly.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              href="/"
              className="rounded-md bg-sage px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-sage/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage transition-colors"
            >
              Go to Homepage
            </Link>
            <Link
              href="/issues"
              className="text-sm font-semibold leading-6 text-charcoal hover:text-sage transition-colors"
            >
              Browse Articles <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}