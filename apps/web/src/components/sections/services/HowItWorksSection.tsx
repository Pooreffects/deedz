'use client';

import { motion } from 'framer-motion';
import { Reveal, usePrefersReducedMotion } from '../home/Reveal';
import { SectionHeading } from '../home/SectionHeading';

const EASE = [0.16, 1, 0.3, 1] as const;

const steps = [
  {
    title: 'Specify',
    body: 'Requirements and acceptance criteria are written down and agreed — the contract everything else is measured against.',
  },
  {
    title: 'Architect',
    body: 'Boundaries, data and integrations are decided explicitly, before they become expensive to change.',
  },
  {
    title: 'Build',
    body: 'Implementation proceeds in reviewable steps against the specification, with AI assistance disciplined by the same rules.',
  },
  {
    title: 'Verify',
    body: 'Work is tested against the agreed criteria. You see evidence, not just assurances.',
  },
];

export function HowItWorksSection() {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <section id='how-it-works' className='border-t border-border bg-bg'>
      <div className='page-shell py-28 md:py-44'>
        <SectionHeading
          eyebrow='How DEEDZ works'
          title='Specification-led. Verified at every step.'
          intro='Understanding the problem comes before building anything. The specification is the contract; engineering — human or AI-assisted — is accountable to it.'
        />

        <div className='relative mt-16 md:mt-20'>
          {/* progress line (desktop) */}
          <motion.svg
            key={reduceMotion ? 'reduced' : 'full'}
            aria-hidden='true'
            viewBox='0 0 1200 8'
            preserveAspectRatio='none'
            className='absolute top-[5px] right-0 left-0 hidden h-2 w-full md:block'
          >
            <motion.line
              x1='0'
              y1='4'
              x2='1200'
              y2='4'
              stroke='var(--accent)'
              strokeWidth='2'
              initial={reduceMotion ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.4, ease: EASE }}
            />
          </motion.svg>

          <ol className='grid gap-10 md:grid-cols-4 md:gap-8'>
            {steps.map((step, i) => (
              <Reveal key={step.title} as='li' delay={i * 0.12}>
                <span
                  aria-hidden='true'
                  className='relative z-10 mb-6 block h-[11px] w-[11px] rotate-45 bg-accent'
                />
                <h3 className='text-xl font-semibold text-fg'>
                  <span className='mr-3 font-mono text-tech font-bold text-accent'>0{i + 1}</span>
                  {step.title}
                </h3>
                <p className='mt-3 leading-copy text-fg-secondary'>{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className='mt-16 grid gap-10 border-t border-border pt-12 md:mt-20 lg:grid-cols-2 lg:gap-16'>
          <Reveal>
            <h3 className='text-xl font-semibold text-fg'>Specification-driven development</h3>
            <p className='measure-reading mt-4 leading-copy text-fg-secondary'>
              Requirements, architectural constraints and acceptance criteria are
              made explicit up front. That clarity is what makes estimates honest,
              changes manageable, and “done” provable — rather than a matter of
              opinion at delivery.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h3 className='text-xl font-semibold text-fg'>Disciplined agentic workflows</h3>
            <p className='measure-reading mt-4 leading-copy text-fg-secondary'>
              Where AI agents assist engineering, they work inside the same
              discipline: tasks defined by the specification, outputs reviewed,
              and results verified before they count as done. Speed without
              surrendering accountability.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
