'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { PROJECT_ENQUIRY_MAILTO } from '@/content/contact';

const EASE = [0.16, 1, 0.3, 1] as const;

const headlineLines = [
  'Turn complex',
  'product ideas into',
  'software people',
  'can rely on.',
];

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id='hero' className='relative overflow-hidden bg-bg'>
      {/* Flowing-line motif (existing DEEDZ graphic language) */}
      <div className='noise-overlay' aria-hidden='true' />

      <div className='page-shell relative z-10 flex min-h-dvh flex-col justify-center pt-32 pb-16 md:pt-36'>
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className='mb-8 flex items-center gap-3 font-mono text-label tracking-[0.18em] text-accent uppercase'
        >
          <span className='inline-block h-px w-10 bg-accent' aria-hidden='true' />
          DEEDZ — Independent product engineering
        </motion.p>

        <h1 className='max-w-5xl text-[clamp(2.25rem,9.5vw,2.75rem)] leading-[0.98] font-bold tracking-[-0.03em] text-fg sm:text-[clamp(2.9rem,8vw,6.75rem)]'>
          {headlineLines.map((line, i) => (
            <span key={line} className='block overflow-hidden pb-[0.08em] -mb-[0.08em]'>
              <motion.span
                className='block will-change-transform'
                initial={reduceMotion ? false : { y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.09, ease: EASE }}
              >
                {line === 'can rely on.' ? (
                  <>
                    can{' '}
                    <span className='relative inline-block whitespace-nowrap'>
                      rely on.
                      <motion.svg
                        aria-hidden='true'
                        viewBox='0 0 220 14'
                        preserveAspectRatio='none'
                        className='absolute -bottom-1 left-0 h-[0.16em] w-full text-accent'
                        initial={reduceMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.4, delay: 0.15 + i * 0.09 + 0.55 }}
                      >
                        <motion.path
                          d='M3 10 C 60 3, 160 3, 217 8'
                          fill='none'
                          stroke='currentColor'
                          strokeWidth='5'
                          strokeLinecap='round'
                          initial={reduceMotion ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.7, delay: 0.15 + i * 0.09 + 0.55, ease: EASE }}
                        />
                      </motion.svg>
                    </span>
                  </>
                ) : (
                  line
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65, ease: EASE }}
          className='mt-10 max-w-2xl'
        >
          <p className='text-lead leading-copy text-fg-secondary'>
            I’m Mohamed Benabdellah, a full-stack product engineer. I design,
            build and improve digital products for founders and teams — product
            thinking and full-stack engineering, with practical AI where it
            earns its place, delivered against clear specifications.
          </p>

          <div className='mt-9 flex flex-wrap items-center gap-4'>
            <a
              href={PROJECT_ENQUIRY_MAILTO}
              className='inline-flex min-h-12 items-center rounded-pill bg-accent px-7 font-semibold text-accent-fg transition-colors duration-200 hover:bg-fg'
            >
              Discuss a project
            </a>
            <Link
              href='/playground'
              className='inline-flex min-h-12 items-center rounded-pill border border-border-strong px-7 font-semibold text-fg transition-colors duration-200 hover:border-fg'
            >
              Explore the Playground
            </Link>
          </div>
        </motion.div>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          className='mt-10 border-t border-border pt-6 font-mono text-[11px] leading-relaxed tracking-[0.14em] text-fg-tertiary uppercase md:mt-14'
        >
          Founder-led practice <span className='text-accent' aria-hidden='true'>·</span> You
          work directly with the engineer who designs and builds your product
        </motion.p>
      </div>
    </section>
  );
}
