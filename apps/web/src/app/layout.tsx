import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, Inter } from 'next/font/google';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import './globals.css';

// DEEDZ typefaces only (DESIGN.md §4): Inter for display/UI, IBM Plex Mono for technical text.
const fontSans = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true, // Inter renders all first-viewport text (body, headings, display)
});

const fontMono = IBM_Plex_Mono({
  subsets: ['latin'],
  // Only weights used by font-mono utilities today: 400 (labels), 500 (medium), 700 (bold button)
  weight: ['400', '500', '700'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
  preload: false, // small technical labels; swap avoids competing with Inter for preload bandwidth
});

export const metadata: Metadata = {
  title: 'DEEDZ | Product Architect',
  description: 'High-performance digital systems and productized assets.',
  metadataBase: new URL('https://deedz.tech'),
};

export const viewport: Viewport = {
  themeColor: '#0b0f10',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang='en'
      className={`dark scroll-smooth ${fontSans.variable} ${fontMono.variable}`}
      suppressHydrationWarning
    >
      <body className='antialiased bg-bg text-fg'>
        <div className='flex flex-col min-h-screen'>
          <Navbar />
          <main className='flex-1'>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
