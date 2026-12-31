import Link from 'next/link';
import { PROJECT_ENQUIRY_MAILTO } from '@/content/contact';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const offers = [
  {
    title: 'New product engineering',
    body: 'From first specification to working software: product definition, architecture and full-stack build, delivered against explicit requirements.',
    detail: 'Specification · Architecture · Build · Launch readiness',
  },
  {
    title: 'Improving existing products',
    body: 'Extend, restructure and improve what already exists, starting with a technical assessment, so changes are deliberate rather than hopeful.',
    detail: 'Assessment · Improvement plan · Implementation',
  },
  {
    title: 'Practical AI capabilities',
    body: 'AI integrated into real product workflows where it earns its place: connected to your models, tools and data, and verified like any other system.',
    detail: 'AI integration · Agent workflows · Verification',
  },
];

export function ServicesIntroSection() {
  return (
    <section id='services' className='border-t border-border bg-bg'>
      <div className='page-shell py-24 md:py-36'>
        <SectionHeading
          eyebrow='Services'
          title='Engagements, in brief.'
          intro='Three ways to work with DEEDZ, one shared principle: clarity before code.'
        />

        <div className='mt-16 md:mt-20'>
          {offers.map((offer, i) => (
            <Reveal key={offer.title} delay={i * 0.05}>
              <article className='grid gap-3 border-t border-border py-8 md:grid-cols-12 md:gap-8 md:py-10'>
                <p className='font-mono text-tech text-accent md:col-span-1'>
                  0{i + 1}
                </p>
                <h3 className='text-xl leading-snug font-semibold text-fg md:col-span-4 md:text-2xl'>
                  {offer.title}
                </h3>
                <div className='md:col-span-7'>
                  <p className='measure-reading leading-copy text-fg-secondary'>
                    {offer.body}
                  </p>
                  <p className='mt-4 font-mono text-[11px] tracking-[0.14em] text-fg-tertiary uppercase'>
                    {offer.detail}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08}>
          <p className='mt-10 flex flex-wrap items-center gap-x-8 gap-y-3'>
            <a
              href={PROJECT_ENQUIRY_MAILTO}
              className='group inline-flex items-center gap-2 font-semibold text-accent'
            >
              Discuss a project
              <span
                aria-hidden='true'
                className='transition-transform duration-200 group-hover:translate-x-1'
              >
                →
              </span>
            </a>
            <Link
              href='/services'
              className='group inline-flex items-center gap-2 font-semibold text-fg-secondary transition-colors hover:text-fg'
            >
              Explore services
              <span
                aria-hidden='true'
                className='transition-transform duration-200 group-hover:translate-x-1'
              >
                →
              </span>
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
