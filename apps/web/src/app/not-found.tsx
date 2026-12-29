import type { Metadata } from 'next';
import Link from 'next/link';
import { LogoMark } from '@/components/brand/LogoMark';

// Next.js returns a real 404 status for this route and injects
// <meta name="robots" content="noindex"> automatically; no robots metadata
// is exported here (verified against the production build in e2e).
export const metadata: Metadata = {
  title: 'Not found | DEEDZ',
};

export default function NotFound() {
  return (
    <section className='bg-bg'>
      <div className='page-shell flex min-h-[calc(100dvh-4.5rem)] flex-col justify-center pt-32 pb-24 md:pt-36'>
        <LogoMark className='h-11 w-11 text-brand' />
        <p className='mt-10 mb-6 flex items-center gap-3 font-mono text-label tracking-[0.18em] text-accent uppercase'>
          <span className='inline-block h-px w-10 bg-accent' aria-hidden='true' />
          404 / Not found
        </p>
        <h1 className='max-w-[14ch] text-balance text-[clamp(2.75rem,6.5vw,5rem)] leading-[1.02] font-bold tracking-[-0.02em] text-fg'>
          Nothing here.
        </h1>
        <p className='measure-reading mt-8 text-lead leading-copy text-fg-secondary'>
          This address doesn’t lead to a page on DEEDZ. It may have moved, or the URL may be
          incorrect.
        </p>
        <p className='mt-10'>
          <Link
            href='/'
            className='inline-flex min-h-12 items-center rounded-pill bg-accent px-7 font-semibold text-accent-fg transition-colors duration-200 hover:bg-fg'
          >
            Back to DEEDZ
          </Link>
        </p>
      </div>
    </section>
  );
}
