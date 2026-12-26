import type { Metadata, Viewport } from 'next';
import { Geist_Mono, Inter } from 'next/font/google';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import './globals.css';

// DEEDZ typefaces: Inter for display/UI, Geist Mono for technical text.
// (Owner decisions M4.1–M4.2: Geist Mono replaced IBM Plex Mono after rendered
// comparisons at DEEDZ label sizes; Red Hat Mono tested M4.2, not adopted. See DESIGN.md §4.)
const fontSans = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true, // Inter renders all first-viewport text (body, headings, display)
});

const fontMono = Geist_Mono({
  subsets: ['latin'],
  // Weights actually used by font-mono utilities: 400/500 labels, 700 for
  // font-bold mono (nav CTA, step numbers). Labels render at 500 via the
  // .font-mono rule in globals.css — mono is not globally bolded.
  weight: ['400', '500', '700'],
  variable: '--font-geist-mono',
  display: 'swap',
  preload: false, // small technical labels; swap avoids competing with Inter for preload bandwidth
});

export const metadata: Metadata = {
  title: 'DEEDZ — Product engineering, built with intent',
  description:
    'Mohamed Benabdellah is a Full-stack Product Engineer behind DEEDZ — product engineering, built with intent: interfaces, workflows and integrations shaped around real user and business needs.',
  // No metadataBase/canonical until the owner purchases a domain.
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
