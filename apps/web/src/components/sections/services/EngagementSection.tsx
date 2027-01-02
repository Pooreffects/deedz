import { PROJECT_ENQUIRY_MAILTO } from '@/content/contact';
import { Reveal } from '../home/Reveal';
import { SectionHeading } from '../home/SectionHeading';

const phases = [
  {
    title: 'Start the conversation',
    body: 'A short message about what you are building, the problem it needs to solve, and where you have reached. You deal directly with me. No sales funnel.',
  },
  {
    title: 'Understand and scope',
    body: 'I work through the problem, constraints and options with you. The result is a specification: scope, deliverables and acceptance criteria agreed before build begins.',
  },
  {
    title: 'Build against the specification',
    body: 'Implementation proceeds in reviewable steps against that specification: interface, application, integrations and AI capabilities engineered as one system.',
  },
  {
    title: 'Verify and hand over',
    body: 'Work is tested against the agreed criteria and handed over with the evidence to show it. What ships is what was specified.',
  },
];

export function EngagementSection() {
  return (
    <section id='engagement' className='border-t border-border bg-bg'>
      <div className='page-shell py-28 md:py-44'>
        <SectionHeading
          eyebrow='Engagement'
          title='Working with a founder-led practice.'
          intro='DEEDZ is intentionally small: one accountable engineer (me), and no hand-offs between sales and delivery. Here is what starting actually looks like.'
        />

        <ol className='mt-16 md:mt-20'>
          {phases.map((phase, i) => (
            <Reveal key={phase.title} as='li' delay={i * 0.05}>
              <div className='grid gap-3 border-t border-border py-8 md:grid-cols-12 md:gap-8 md:py-10'>
                <p className='font-mono text-tech font-bold text-accent md:col-span-1'>0{i + 1}</p>
                <h3 className='text-xl leading-snug font-semibold text-fg md:col-span-4 md:text-2xl'>
                  {phase.title}
                </h3>
                <p className='measure-reading leading-copy text-fg-secondary md:col-span-7'>
                  {phase.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.08}>
          <p className='mt-12 border-t border-border pt-8 font-mono text-[11px] leading-relaxed tracking-[0.14em] text-fg-tertiary uppercase'>
            Founder-led practice <span className='text-accent' aria-hidden='true'>·</span>{' '}
            You work directly with the engineer who designs and builds your product
          </p>
          <p className='mt-8'>
            <a
              href={PROJECT_ENQUIRY_MAILTO}
              className='inline-flex min-h-12 items-center rounded-pill bg-accent px-7 font-semibold text-accent-fg transition duration-200 hover:bg-fg active:scale-[0.97]'
            >
              Start the conversation
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
