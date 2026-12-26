import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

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
    <Reveal>
      <p className='mb-6 flex items-center gap-3 font-mono text-label tracking-[0.18em] text-accent uppercase'>
        <span className='inline-block h-px w-10 bg-accent' aria-hidden='true' />
        {eyebrow}
      </p>
      <h2 className='text-h2 leading-heading font-bold tracking-[-0.02em] text-balance text-fg'>{title}</h2>
      {intro ? (
        <p className='measure-reading mt-6 text-lead leading-copy text-fg-secondary'>{intro}</p>
      ) : null}
    </Reveal>
  );
}
