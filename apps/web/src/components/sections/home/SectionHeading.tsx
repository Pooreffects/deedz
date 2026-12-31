import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

// Shared section opening: eyebrow settles first, the heading follows with
// a grouped upward reveal, and the supporting statement settles last
// (60–100ms-scale staggers, once per section entry; see Reveal variants).
export function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
}) {
  return (
    <>
      <Reveal variant='eyebrow' className='mb-6'>
        <p className='flex items-center gap-3 font-mono text-label tracking-[0.18em] text-accent uppercase'>
          <span className='inline-block h-px w-10 bg-accent' aria-hidden='true' />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal variant='heading' delay={0.07}>
        <h2 className='text-h2 leading-heading font-bold tracking-[-0.02em] text-balance text-fg'>{title}</h2>
      </Reveal>
      {intro ? (
        <Reveal variant='support' delay={0.14} className='mt-6'>
          <p className='measure-reading text-lead leading-copy text-fg-secondary'>{intro}</p>
        </Reveal>
      ) : null}
    </>
  );
}
