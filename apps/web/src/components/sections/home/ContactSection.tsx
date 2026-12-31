import {
  PROJECT_ENQUIRY_EMAIL,
  PROJECT_ENQUIRY_MAILTO,
} from '@/content/contact';
import { Reveal } from './Reveal';

export function ContactSection() {
  return (
    <section id='contact' className='border-t border-border bg-surface'>
      <div className='page-shell py-24 md:py-36'>
        <Reveal variant='eyebrow' className='mb-6'>
          <p className='flex items-center gap-3 font-mono text-label tracking-[0.18em] text-accent uppercase'>
            <span
              className='inline-block h-px w-10 bg-accent'
              aria-hidden='true'
            />
            Contact
          </p>
        </Reveal>
        <Reveal variant='heading' delay={0.07}>
          <h2 className='max-w-3xl text-[clamp(2.5rem,6vw,5rem)] leading-[1.02] font-bold tracking-[-0.02em] text-fg'>
            Discuss a project.
          </h2>
        </Reveal>
        <Reveal variant='support' delay={0.14} className='mt-6'>
          <p className='measure-reading text-lead leading-copy text-fg-secondary'>
            Have something to build or improve? Tell me what you&apos;re working
            on, what&apos;s getting in the way, and what you&apos;re aiming for.
            We&apos;ll talk directly and work out what it takes.
          </p>
        </Reveal>
        <div className='mt-9 flex flex-wrap items-center gap-5'>
          <a
            href={PROJECT_ENQUIRY_MAILTO}
            className='inline-flex min-h-12 items-center rounded-pill bg-accent px-7 font-semibold text-accent-fg transition-colors duration-200 hover:bg-fg'
          >
            Discuss a project
            <span aria-hidden='true' className='ml-2'>
              ↗
            </span>
          </a>
          <p className='max-w-sm text-sm leading-relaxed text-fg-tertiary'>
            Temporary contact address while DEEDZ’s branded domain email is
            being set up:{' '}
            <span className='text-fg-secondary'>{PROJECT_ENQUIRY_EMAIL}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
