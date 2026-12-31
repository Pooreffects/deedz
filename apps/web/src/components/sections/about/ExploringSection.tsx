import { ABOUT_EXPLORING } from '@/content/about';
import { Reveal } from '@/components/sections/home/Reveal';
import { SectionHeading } from '@/components/sections/home/SectionHeading';

export function ExploringSection() {
  return (
    <section className='border-t border-border bg-surface'>
      <div className='page-shell py-24 md:py-36'>
        <div className='grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16'>
          <div className='lg:col-span-5'>
            <SectionHeading
              eyebrow='05 · What I’m building and exploring'
              title='The work, without the curtain.'
              intro={ABOUT_EXPLORING.intro}
            />
          </div>
          <ul className='lg:col-span-7'>
            {ABOUT_EXPLORING.items.map((item, i) => (
              <Reveal key={item.title} as='li' delay={i * 0.05}>
                <article className='border-t border-border py-8 first:border-t-0 first:pt-0 lg:first:pt-8'>
                  <h3 className='text-lg font-semibold text-fg md:text-xl'>
                    {item.title}
                  </h3>
                  <p className='measure-reading mt-2 leading-copy text-fg-secondary'>
                    {item.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
