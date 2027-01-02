import Image from 'next/image';
import { ABOUT_IDENTITY } from '@/content/about';
import { Reveal } from '@/components/sections/home/Reveal';
import { TechMarquee } from './TechMarquee';

export function AboutHero() {
  return (
    <section className='relative overflow-hidden border-t border-border bg-bg'>
      <div className='page-shell relative z-10 pt-36 pb-20 md:pt-44 md:pb-24'>
        {/* Mobile order: identity → portrait → introduction, so the human
            subject lands in the first viewport at every width. On lg the
            portrait spans both rows on the right. */}
        <div className='grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-8'>
          <div className='min-w-0 lg:col-span-7'>
            <Reveal variant='eyebrow' className='mb-6'>
              <p className='flex items-center gap-3 font-mono text-label tracking-[0.18em] text-accent uppercase'>
                <span
                  className='inline-block h-px w-10 bg-accent'
                  aria-hidden='true'
                />
                About: the engineer behind DEEDZ
              </p>
            </Reveal>
            <Reveal variant='heading' delay={0.07}>
              <h1 className='max-w-[16ch] text-balance text-[clamp(2.75rem,6.5vw,5rem)] leading-[1.02] font-bold tracking-[-0.02em] text-fg'>
                {ABOUT_IDENTITY.role}
              </h1>
            </Reveal>
            <Reveal variant='support' delay={0.14} className='mt-6'>
              <p className='measure-reading text-lead leading-copy font-medium text-fg'>
                “{ABOUT_IDENTITY.positioning}”
              </p>
            </Reveal>
          </div>

          <Reveal variant='visual' delay={0.1} className='min-w-0 lg:col-span-5 lg:row-span-2'>
            {/* Source is 414px wide: cap display below lg so it never upscales soft */}
            <figure className='mx-auto w-full max-w-[440px] lg:max-w-none'>
              <div className='relative aspect-[2/3] w-full overflow-hidden rounded-card border border-border bg-surface'>
                {/* Above-the-fold LCP image at every viewport (verified via
                    LargestContentfulPaint entries): Next 16 preload strategy
                    — `preload` inserts the head preload hint and
                    fetchPriority="high" forwards to both hint and <img>.
                    (The deprecated `priority` prop is intentionally unused.) */}
                <Image
                  src='/images/about/portrait-black-white.jpg'
                  alt='Black-and-white portrait of Mohamed Benabdellah: curly hair, beard and round glasses, looking up and to the side against a diagonal shadow'
                  fill
                  preload
                  fetchPriority='high'
                  sizes='(max-width: 1023px) 440px, (max-width: 1440px) 38vw, 560px'
                  className='object-cover object-[center_22%]'
                />
                {/* Subtle lower-edge blend into the page background: the
                    photograph softens into the composition instead of ending
                    at a hard crop. Sharpness/features untouched above it. */}
                <div
                  className='pointer-events-none absolute inset-x-0 bottom-0 h-[32%] bg-gradient-to-t from-bg via-bg/45 to-transparent'
                  aria-hidden='true'
                />
              </div>
              <figcaption className='mt-4 flex flex-wrap items-baseline justify-between gap-2 font-mono text-[11px] leading-relaxed tracking-[0.12em] text-fg-tertiary uppercase'>
                <span>{ABOUT_IDENTITY.name}</span>
                <span>{ABOUT_IDENTITY.role}</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className='min-w-0 lg:col-span-7'>
            <Reveal variant='support'>
              {ABOUT_IDENTITY.intro.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className='measure-reading mt-2 leading-copy text-fg-secondary first:mt-0'
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>
            {/* Practice statement: a confident identity line, not a metadata
                card. The Caveat statement gets the distinct delayed accent
                reveal, after the introduction settles. */}
            <Reveal variant='accent' delay={0.18} className='mt-20'>
              <div className='border-t border-border pt-16'>
                <p className='flex items-center gap-3 font-mono text-label tracking-[0.18em] text-accent uppercase'>
                  <span
                    className='inline-block h-px w-8 bg-accent'
                    aria-hidden='true'
                  />
                  {ABOUT_IDENTITY.practice.label}
                </p>
                <p className='mt-4 font-script text-[2.31rem] leading-[1.15] font-semibold text-fg md:text-[3.19rem]'>
                  {ABOUT_IDENTITY.practice.statement}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Full-bleed technology band: takes the place of the former facts row,
          spanning the viewport independently of the content container. */}
      <TechMarquee />
    </section>
  );
}
