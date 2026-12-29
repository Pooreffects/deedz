'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';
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
  const heroRef = useRef<HTMLElement>(null);
  // Hero-to-next-section depth — intent becomes structure: progress runs
  // 0 (hero top at viewport top) to 1 (hero bottom leaving the viewport),
  // then settles — no sticky narrative, no scroll-jacking. Far layer lags
  // (+y, eases down in opacity); foreground stays near-stable (-12px,
  // gentle fade). The middle trail is a solid signal that *draws itself*
  // with scroll (pathLength 0.18→1 over progress 0→0.7): its beginning is
  // visible at load, the curve changes direction twice, then resolves into
  // a horizontal run just above the section divider — echoed by a short
  // continuation rule at the top of Capabilities. The trail container
  // counter-moves slightly (-24px) and never vanishes abruptly (opacity
  // floors at 0.15 beyond the boundary). Desktop-only (`hidden lg:block`)
  // so tablet/mobile keep a simpler two-plane transition; reduced motion
  // drops every layer to the static composition (style undefined, trail
  // fully drawn).
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const farY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const farOpacity = useTransform(scrollYProgress, [0, 0.65, 1], [1, 0.65, 0.3]);
  const midY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const midOpacity = useTransform(scrollYProgress, [0, 1], [0.6, 0.15]);
  const trailDraw = useTransform(scrollYProgress, [0, 0.7], [0.18, 1]);
  const fgY = useTransform(scrollYProgress, [0, 1], [0, -12]);
  const fgOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.7]);

  return (
    <section ref={heroRef} id='hero' className='relative overflow-hidden bg-bg'>
      {/* Far layer: existing flowing-line motif (DEEDZ graphic language) */}
      <motion.div
        aria-hidden='true'
        data-parallax-layer='far'
        className='pointer-events-none absolute inset-x-0 -inset-y-16 will-change-transform'
        style={reduceMotion ? undefined : { y: farY, opacity: farOpacity }}
      >
        <div className='noise-overlay' aria-hidden='true' />
      </motion.div>

      {/* Middle layer: the signal trail. It enters from the left edge,
          sags, rises, dives, then resolves horizontal just above the
          section divider and exits the right edge — intent becoming
          structure. Desktop-only. The -64px bleed past the hero edge
          (clipped by the section) exceeds the -24px counter-move, so the
          resolved run always reaches the border. */}
      <motion.div
        aria-hidden='true'
        data-parallax-layer='mid'
        className='pointer-events-none absolute inset-x-0 -bottom-16 hidden h-[34vh] opacity-60 lg:block'
        style={reduceMotion ? undefined : { y: midY, opacity: midOpacity }}
      >
        <svg
          viewBox='0 0 1440 260'
          preserveAspectRatio='none'
          className='h-full w-full text-accent'
          aria-hidden='true'
        >
          <motion.path
            d='M-20 96 C 260 150, 480 60, 720 118 C 940 172, 1060 196, 1200 200 L 1460 201'
            fill='none'
            stroke='currentColor'
            strokeWidth='1.75'
            strokeLinecap='round'
            style={reduceMotion ? undefined : { pathLength: trailDraw }}
          />
        </svg>
      </motion.div>

      <motion.div
        data-parallax-layer='foreground'
        className='page-shell relative z-10 flex min-h-dvh flex-col justify-center pt-32 pb-16 md:pt-36'
        style={reduceMotion ? undefined : { y: fgY, opacity: fgOpacity }}
      >
        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className='mb-8 flex items-center gap-3 font-mono text-label tracking-[0.18em] text-accent uppercase'
        >
          <span className='inline-block h-px w-10 bg-accent' aria-hidden='true' />
          DEEDZ · Independent product engineering
        </motion.p>

        <h1 className='max-w-5xl text-[clamp(2.25rem,9.5vw,2.75rem)] leading-[0.98] font-bold tracking-[-0.03em] text-fg sm:text-[clamp(2.9rem,8vw,6.75rem)]'>
          {headlineLines.map((line, i) => (
            <span
              key={line}
              className={`block overflow-hidden ${
                line === 'can rely on.' ? 'pb-[0.26em] -mb-[0.26em]' : 'pb-[0.08em] -mb-[0.08em]'
              }`}
            >
              <motion.span
                className='block will-change-transform'
                initial={reduceMotion ? false : { y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.09, ease: EASE }}
              >
                {line === 'can rely on.' ? (
                  <>
                    can{' '}
                    <span className='relative inline-block font-script text-[1.375em] tracking-normal whitespace-nowrap text-accent'>
                      RELY ON.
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
            build and improve digital products for founders and teams, combining
            product thinking and full-stack engineering with practical AI where
            it earns its place, and delivering against clear specifications.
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
      </motion.div>
    </section>
  );
}
