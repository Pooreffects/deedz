import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import localFont from 'next/font/local';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Cursor } from '@/components/layout/Cursor';
import { HOME_DESCRIPTION, SITE_URL, personJsonLd, websiteJsonLd } from '@/content/site';
import './globals.css';

// Pre-paint theme init (runs before first render/hydration via
// beforeInteractive, so there is no flash of the wrong theme). An explicit
// stored choice wins; otherwise the OS preference decides. Storage access is
// guarded — any failure falls back to the OS preference, then dark. The
// storage key must stay in sync with THEME_STORAGE_KEY in ThemeToggle.tsx.
const themeInitScript = `(function(){try{var t=null;try{t=window.localStorage.getItem('deedz-theme');}catch(e){}var isLight=t==='light'||(t!=='dark'&&window.matchMedia('(prefers-color-scheme: light)').matches);var el=document.documentElement;el.classList.toggle('light',isLight);el.classList.toggle('dark',!isLight);el.dataset.theme=isLight?'light':'dark';}catch(e){}})();`;

// DEEDZ typefaces, self-hosted with next/font/local (no build-time or runtime
// Google Fonts requests; the Turbopack Google Fonts loader fails on Caveat's
// generated stylesheet URL). Files in ./fonts are the exact latin variable
// WOFF2 assets served by the Google Fonts css2 API, with SIL OFL notices
// alongside. Inter for display/UI/body, Caveat as a restrained cursive
// editorial accent (a few statement words only). Technical metadata uses the
// system monospace stack in globals.css; no mono family is downloaded. Caveat
// was chosen over Kalam after rendered comparison in DEEDZ contexts (Dec 2026):
// Kalam's heavy marker weight dominated and read childish at display sizes,
// Caveat reads as a light handwritten annotation. See DESIGN.md §4.
const fontSans = localFont({
  src: './fonts/inter-latin.woff2',
  weight: '100 900',
  style: 'normal',
  variable: '--font-inter',
  display: 'swap',
  preload: true, // Inter renders all first-viewport text (body, headings, display)
});

const fontScript = localFont({
  src: './fonts/caveat-latin.woff2',
  // Variable file spans 400-700; the three editorial placements render at
  // 600 (statement) and 700 (inherited heading weight). Not preloaded: it
  // never carries first-paint body text, and swap avoids competing with
  // Inter for preload bandwidth.
  weight: '400 700',
  style: 'normal',
  variable: '--font-caveat',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  // Every absolute URL (canonical, OG, JSON-LD, sitemap, robots) derives
  // from this origin — see src/content/site.ts (SITE_URL env, build-time).
  metadataBase: new URL(SITE_URL),
  title: 'DEEDZ: Product engineering, built with intent',
  description: HOME_DESCRIPTION,
};

// Entity graph: the person behind DEEDZ and the DEEDZ website itself.
const entityJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [personJsonLd, websiteJsonLd],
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
      data-scroll-behavior='smooth'
      className={`dark scroll-smooth ${fontSans.variable} ${fontScript.variable}`}
      suppressHydrationWarning
    >
      <body className='antialiased bg-bg text-fg'>
        <Script id='theme-init' strategy='beforeInteractive'>
          {themeInitScript}
        </Script>
        <div className='flex flex-col min-h-screen'>
          <Navbar />
          <main className='flex-1'>{children}</main>
          <Footer />
        </div>
        <Cursor />
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entityJsonLd) }}
        />
      </body>
    </html>
  );
}
