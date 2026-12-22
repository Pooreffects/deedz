import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const facts = [
  {
    label: 'One engineer, end to end',
    body: 'DEEDZ is a one-engineer practice. The person who specifies, designs and builds your product is the person you talk to.',
  },
  {
    label: 'Direct accountability',
    body: 'No account managers and no hand-offs between sales and delivery. Decisions, trade-offs and results are owned by the founder.',
  },
  {
    label: 'Built on a modern, explicit stack',
    body: 'Next.js, TypeScript and a Turborepo monorepo — the same foundations this site and the Playground are being built on.',
  },
];

export function FounderSection() {
  return (
    <section id='about' className='border-t border-border bg-bg'>
      <div className='page-shell py-24 md:py-36'>
        <div className='grid gap-12 lg:grid-cols-12 lg:gap-16'>
          <div className='lg:col-span-5'>
            <SectionHeading
              eyebrow='Who is accountable'
              title='One accountable engineer.'
              intro='DEEDZ is intentionally small. That is not a limitation to apologise for — it is the operating model: narrow focus, direct communication, and work backed by evidence rather than headcount.'
            />
          </div>

          <div className='lg:col-span-7'>
            {facts.map((fact, i) => (
              <Reveal key={fact.label} delay={i * 0.05}>
                <article className='border-t border-border py-7 first:border-t-0 first:pt-0 lg:first:pt-7'>
                  <h3 className='flex items-baseline gap-4 text-lg font-semibold text-fg md:text-xl'>
                    <span className='font-mono text-tech text-accent'>0{i + 1}</span>
                    {fact.label}
                  </h3>
                  <p className='measure-reading mt-3 leading-copy text-fg-secondary'>{fact.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
