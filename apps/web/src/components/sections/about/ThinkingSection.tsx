import {
  ABOUT_METHOD,
  ABOUT_THINKING_INTRO,
  ABOUT_THINKING_STEPS,
} from '@/content/about';
import { Reveal } from '@/components/sections/home/Reveal';
import { SectionHeading } from '@/components/sections/home/SectionHeading';

export function ThinkingSection() {
  return (
    <section className='border-t border-border bg-bg'>
      <div className='page-shell py-24 md:py-36'>
        <div className='grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16'>
          <div className='lg:col-span-5'>
            <SectionHeading
              eyebrow='03 · How I think about engineering'
              title='Understand the problem. Build what solves it.'
              intro={ABOUT_THINKING_INTRO}
            />
            <Reveal delay={0.08}>
              <aside className='mt-10 rounded-panel border border-border bg-surface p-7 md:p-8'>
                <h3 className='text-lg font-semibold text-fg'>
                  {ABOUT_METHOD.title}
                </h3>
                <p className='mt-3 leading-copy text-fg-secondary'>
                  {ABOUT_METHOD.body}
                </p>
              </aside>
            </Reveal>
          </div>
          <ol className='lg:col-span-7'>
            {ABOUT_THINKING_STEPS.map((step, i) => (
              <Reveal key={step.title} as='li' delay={i * 0.05}>
                <div className='flex gap-6 border-t border-border py-10 first:border-t-0 first:pt-0 md:gap-10 lg:first:pt-2'>
                  <span
                    className='font-mono text-sm font-medium text-accent'
                    aria-hidden='true'
                  >
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className='text-xl font-semibold text-fg md:text-2xl'>
                      {step.title}
                    </h3>
                    <p className='measure-reading mt-3 leading-copy text-fg-secondary'>
                      {step.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
