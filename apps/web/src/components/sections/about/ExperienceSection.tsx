import { ABOUT_EXPERIENCE, ABOUT_EXPERIENCE_INTRO } from '@/content/about';
import { Reveal } from '@/components/sections/home/Reveal';
import { SectionHeading } from '@/components/sections/home/SectionHeading';

export function ExperienceSection() {
  return (
    <section className='light border-t border-border bg-bg text-fg'>
      <div className='page-shell py-24 md:py-36'>
        <div className='grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16'>
          <div className='lg:col-span-5'>
            <SectionHeading
              eyebrow='02 · Experience'
              title='Work that taught me how products actually get built.'
              intro={ABOUT_EXPERIENCE_INTRO}
            />
          </div>
          <div className='lg:col-span-7'>
            {ABOUT_EXPERIENCE.map((entry, i) => (
              <Reveal key={`${entry.org}-${entry.role}`} delay={i * 0.05}>
                <article className='border-t border-border py-10 first:border-t-0 first:pt-0 lg:first:pt-2'>
                  <p className='flex flex-wrap items-baseline gap-x-4 gap-y-1 font-mono text-[11px] tracking-[0.18em] text-accent-strong uppercase'>
                    <span>{entry.org}</span>
                    {entry.period ? (
                      <span className='text-fg-tertiary normal-case tracking-normal'>{entry.period}</span>
                    ) : null}
                  </p>
                  <h3 className='mt-3 text-xl font-semibold text-fg md:text-2xl'>{entry.role}</h3>
                  <ul className='mt-4 space-y-2.5'>
                    {entry.bullets.map((bullet) => (
                      <li key={bullet.slice(0, 40)} className='flex gap-3 leading-copy text-fg-secondary'>
                        <span
                          className='mt-[13px] inline-block h-px w-5 shrink-0 bg-accent-strong'
                          aria-hidden='true'
                        />
                        <span className='measure-reading'>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
