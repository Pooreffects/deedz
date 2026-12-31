import { ABOUT_INTERESTS } from '@/content/about';
import { Reveal } from '@/components/sections/home/Reveal';
import { SectionHeading } from '@/components/sections/home/SectionHeading';

export function InterestsSection() {
  return (
    <section className='light border-t border-border bg-bg text-fg'>
      <div className='page-shell py-24 md:py-36'>
        <SectionHeading
          eyebrow='04 · Engineering interests'
          title='Where my experience meets what I’m building toward.'
          intro='Across the stack — from frontend architecture and application workflows to system integrations and practical AI.'
        />
        <ul className='mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-panel border border-border bg-border md:mt-20 md:grid-cols-2 lg:grid-cols-3'>
          {ABOUT_INTERESTS.map((interest, i) => (
            <Reveal
              key={interest.title}
              as='li'
              delay={(i % 3) * 0.06}
              className='bg-bg'
            >
              <article className='h-full p-7 md:p-8'>
                <h3 className='text-lg leading-snug font-semibold text-fg'>
                  {interest.title}
                </h3>
                <p className='mt-3 text-[0.9375rem] leading-copy text-fg-secondary'>
                  {interest.body}
                </p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
