import { ABOUT_CREATURE_STATES } from '@/content/about';
import { Reveal } from '@/components/sections/home/Reveal';
import { SectionHeading } from '@/components/sections/home/SectionHeading';

/**
 * Static narrative layer for the cinematic interlude. The client creature
 * experience (CreatureExperience) enhances this section with a lazy R3F
 * scene; without WebGL, JS, or motion preference, this text is the story.
 */
export function CreatureSection() {
  return (
    <section aria-label='A visual metaphor in three states: curiosity, understanding, engineering' className='border-t border-border bg-bg'>
      <div className='page-shell py-24 md:py-36'>
        <SectionHeading
          eyebrow='Interlude — curiosity to structure'
          title='The creature is a metaphor, not a mascot.'
          intro='The creature isn’t me, and it isn’t a mascot. It’s DEEDZ’s visual metaphor for the way I approach engineering: curiosity first, understanding next, then the discipline to turn what I’ve learned into structure.'
        />
        <div className='mt-14 grid grid-cols-1 gap-10 md:mt-20 lg:grid-cols-3 lg:gap-8'>
          {ABOUT_CREATURE_STATES.map((state, i) => (
            <Reveal key={state.id} delay={i * 0.06}>
              <article className='border-t-2 border-accent pt-6'>
                <p className='font-mono text-[11px] tracking-[0.18em] text-accent uppercase'>
                  {state.label}
                </p>
                <h3 className='mt-3 text-xl leading-snug font-semibold text-fg'>{state.title}</h3>
                <p className='mt-3 leading-copy text-fg-secondary'>{state.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
