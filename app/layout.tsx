import './globals.css';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Vox Clara - A Student Journal of Christian Thought',
  description: 'Vox Clara is a student journal dedicated to exploring Christian thought through academic articles, reflections, and dialogue.',
  keywords: ['Christian thought', 'theology', 'philosophy', 'student journal', 'academic writing'],
  authors: [{ name: 'Vox Clara Editorial Team' }],
  creator: 'Vox Clara',
  publisher: 'Vox Clara',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://voxclara.com',
    title: 'Vox Clara - A Student Journal of Christian Thought',
    description: 'Vox Clara is a student journal dedicated to exploring Christian thought through academic articles, reflections, and dialogue.',
    siteName: 'Vox Clara',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vox Clara - A Student Journal of Christian Thought',
    description: 'Vox Clara is a student journal dedicated to exploring Christian thought through academic articles, reflections, and dialogue.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}