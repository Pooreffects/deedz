import Link from 'next/link';
import { PROJECT_ENQUIRY_MAILTO } from '@/content/contact';
import { Reveal } from '@/components/sections/home/Reveal';
import { HeroBackground } from './HeroBackground';

const headlineLines = [
  'Turn complex',
  'product ideas into',
  'software people',
  'can rely on.',
];

export function HeroSection() {
  return (
    <section id='hero' data-cursor-scope='' className='relative overflow-hidden bg-bg'>
      <HeroBackground />

      <div className='page-shell relative z-10 flex min-h-dvh flex-col justify-center pt-32 pb-16 md:pt-36'>
        {/* Hero typography entrance (once, complements the orbital system
            entering from the right): eyebrow settles, headline rises as a
            group, supporting statement follows. CTAs stay static. */}
        <Reveal variant='eyebrow' className='mb-8'>
          <p className='flex items-center gap-3 font-mono text-label tracking-[0.18em] text-accent uppercase'>
            <span
              className='inline-block h-px w-10 bg-accent'
              aria-hidden='true'
            />
            DEEDZ · Independent product engineering
          </p>
        </Reveal>

        <Reveal variant='heading' delay={0.07}>
          <h1 className='max-w-5xl text-[clamp(2.25rem,9.5vw,2.75rem)] leading-[0.98] font-bold tracking-[-0.03em] text-fg sm:text-[clamp(2.9rem,8vw,6.75rem)]'>
            {headlineLines.map((line) => (
              <span key={line} className='block'>
                {line === 'can rely on.' ? (
                  <>
                    can{' '}
                    <span className='relative inline-block font-script text-[1.375em] tracking-normal whitespace-nowrap text-accent'>
                      Rely on.
                      <svg
                        aria-hidden='true'
                        viewBox='0 0 220 14'
                        preserveAspectRatio='none'
                        className='absolute -bottom-1 left-0 h-[0.16em] w-full text-accent'
                      >
                        <path
                          d='M3 10 C 60 3, 160 3, 217 8'
                          fill='none'
                          stroke='currentColor'
                          strokeWidth='5'
                          strokeLinecap='round'
                        />
                      </svg>
                    </span>
                  </>
                ) : (
                  line
                )}
              </span>
            ))}
          </h1>
        </Reveal>

        <div className='mt-10 max-w-2xl'>
          <Reveal variant='support' delay={0.14}>
            <p className='text-lead leading-copy text-fg-secondary'>
              I design, build, and improve digital products for founders and
              teams. From shaping the solution to shipping the software, I bring
              product judgment, full-stack engineering, and practical AI to the
              work.
            </p>
          </Reveal>

          <div className='mt-9 flex flex-wrap items-center gap-4'>
            <a
              href={PROJECT_ENQUIRY_MAILTO}
              data-cursor='cta'
              className='inline-flex min-h-12 items-center rounded-pill bg-accent px-7 font-semibold text-accent-fg transition duration-200 hover:bg-fg active:scale-[0.97]'
            >
              Discuss a project
            </a>
            <Link
              href='/playground'
              data-cursor='cta'
              className='inline-flex min-h-12 items-center rounded-pill border border-border-strong px-7 font-semibold text-fg transition duration-200 hover:border-fg active:scale-[0.97]'
            >
              Explore the Playground
            </Link>
          </div>
        </div>

        <p className='mt-10 border-t border-border pt-6 font-mono text-[11px] leading-relaxed tracking-[0.14em] text-fg-tertiary uppercase md:mt-14'>
          Founder-led practice{' '}
          <span className='text-accent' aria-hidden='true'>
            ·
          </span>{' '}
          You work directly with the engineer who designs and builds your
          product
        </p>
      </div>
    </section>
  );
}
