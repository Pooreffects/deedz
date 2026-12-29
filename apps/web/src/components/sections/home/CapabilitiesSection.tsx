import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const rows = [
  {
    problem: 'An idea, but no reliable path from concept to product',
    capability:
      'Product thinking before code. Workflows, constraints and success criteria are defined and written down first, so engineering effort goes into the right product, not just any product.',
    detail: 'Product definition · Technical architecture · Specification',
  },
  {
    problem: 'An existing product that is hard to change safely',
    capability:
      'Full-stack improvement without the rewrite gamble. Existing applications are extended and restructured in verified steps, with the boundaries made explicit before anything is touched.',
    detail: 'Application engineering · Interfaces · Systems integration',
  },
  {
    problem: 'AI features that work in demos, not in products',
    capability:
      'Practical AI integration treated as engineering, not decoration: defined inputs and outputs, failure handling, and verification: the same discipline as any other part of the system.',
    detail: 'AI integration · Agent workflows · Model & tool connectivity',
  },
  {
    problem: 'Shipping fast, but breaking trust along the way',
    capability:
      'Specification-led delivery. Requirements, architectural constraints and acceptance criteria are agreed up front, then implementation is tested against them. Evidence, not assurances.',
    detail: 'Spec-driven development · Acceptance criteria · Testing',
  },
];

export function CapabilitiesSection() {
  return (
    <section id='capabilities' className='relative border-t border-border bg-bg'>
      {/* Hero trail handoff: the hero signal resolves into a horizontal run
          just above this section's divider and continues here as a short
          rule below it — intent becoming structure. Desktop-only, matching
          the trail; static (no motion) so reduced-motion is unaffected. */}
      <span
        aria-hidden='true'
        className='pointer-events-none absolute top-[15px] right-0 hidden h-px w-40 bg-accent opacity-60 lg:block'
      />
      <div className='page-shell py-24 md:py-36'>
        <SectionHeading
          eyebrow='What DEEDZ does'
          title={
            <>
              Built for the problems
              <br />
              between idea and product.
            </>
          }
          intro='I’m an independent product engineer working with founders and teams. Each engagement starts from a concrete problem, and the engineering capability it actually needs.'
        />

        <div className='mt-16 md:mt-20'>
          {rows.map((row, i) => (
            <Reveal key={row.problem} delay={i * 0.05}>
              <article className='grid gap-4 border-t border-border py-8 md:grid-cols-12 md:gap-8 md:py-10'>
                <p className='font-mono text-tech font-bold text-accent md:col-span-1'>0{i + 1}</p>
                <h3 className='text-xl leading-snug font-semibold text-fg md:col-span-4 md:text-2xl'>
                  {row.problem}
                </h3>
                <div className='md:col-span-7'>
                  <p className='measure-reading leading-copy text-fg-secondary'>{row.capability}</p>
                  <p className='mt-4 font-mono text-[11px] tracking-[0.14em] text-fg-tertiary uppercase'>
                    {row.detail}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
