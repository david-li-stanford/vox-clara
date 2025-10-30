import Link from 'next/link';

const navigation = [
  { name: 'About', href: '/about' },
  { name: 'Team', href: '/team' },
  { name: 'Issues', href: '/issues' },
  { name: 'Blog', href: '/blog' },
  { name: 'Submit', href: '/submit' },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="mx-auto max-w-content px-6 py-12 lg:px-8">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex justify-center space-x-6 md:order-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm text-gray-500 hover:text-sage transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>
          <div className="mt-8 md:order-1 md:mt-0">
            <div className="text-center md:text-left">
              <Link href="/" className="text-xl font-serif font-semibold text-charcoal">
                Vox Clara
              </Link>
              <p className="mt-2 text-sm text-gray-500">
                A student journal of Christian thought
              </p>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-8">
          <p className="text-center text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Vox Clara. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}