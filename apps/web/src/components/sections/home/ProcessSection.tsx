import { Reveal } from './Reveal';

const steps = [
  {
    title: 'Specify',
    body: 'Requirements, workflows and constraints are written down before build begins, including what “done” means and how it will be checked.',
  },
  {
    title: 'Architect',
    body: 'Systems, data and integrations are decided explicitly, so the product can change without everything depending on everything else.',
  },
  {
    title: 'Build',
    body: 'Full-stack implementation in small, reviewable steps: interfaces, application logic and AI capabilities built as one system.',
  },
  {
    title: 'Verify',
    body: 'Work is tested against the agreed acceptance criteria. What ships is what was specified, with the evidence to show it.',
  },
];

export function ProcessSection() {
  return (
    <section id='process' className='light bg-bg text-fg'>
      <div className='page-shell py-24 md:py-36'>
       <div className='grid items-center gap-12 lg:grid-cols-12 lg:gap-16'>
        <div className='lg:col-span-6'>
        <Reveal variant='eyebrow' className='mb-6'>
          <p className='flex items-center gap-3 font-mono text-label tracking-[0.18em] text-accent-strong uppercase'>
            <span
              className='inline-block h-px w-10 bg-accent-strong'
              aria-hidden='true'
            />
            How DEEDZ works
          </p>
        </Reveal>
        <Reveal variant='heading' delay={0.07}>
          <h2 className='text-h2 leading-heading font-bold tracking-[-0.02em] text-fg'>
            Specification-led.
            <br />
            Verified at every step.
          </h2>
        </Reveal>
        <Reveal variant='support' delay={0.14} className='mt-6'>
          <p className='measure-reading text-lead leading-copy text-fg-secondary'>
            The same discipline applies to AI-assisted and agentic engineering:
            outputs must be traceable, reviewable, and verified before
            they&apos;re trusted.
          </p>
        </Reveal>
        </div>
        <Reveal variant='visual' delay={0.12} className='lg:col-span-6'>
          <div className='ill-lift mx-auto w-full max-w-[440px] lg:max-w-[560px]'>
            <picture>
              <source
                type='image/webp'
                srcSet='/illustrations/process-illu-680.webp 680w, /illustrations/process-illu-1120.webp 1120w'
                sizes='(min-width:1024px) 560px, 440px'
              />
              <img
                src='/illustrations/process-illu.svg'
                alt=''
                aria-hidden='true'
                width={2918}
                height={2432}
                loading='lazy'
                decoding='async'
                draggable={false}
                className='h-auto w-full'
              />
            </picture>
          </div>
        </Reveal>
       </div>

        <ol className='mt-16 grid gap-px overflow-hidden rounded-panel border border-border bg-border md:mt-20 md:grid-cols-2 xl:grid-cols-4'>
          {steps.map((step, i) => (
            <Reveal
              key={step.title}
              as='li'
              delay={i * 0.06}
              className='flex flex-col bg-elevated p-8'
            >
              <p className='font-mono text-tech text-accent-strong'>0{i + 1}</p>
              <h3 className='mt-5 text-xl font-semibold text-fg'>
                {step.title}
              </h3>
              <p className='mt-3 leading-copy text-fg-secondary'>{step.body}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.1}>
          <p className='mt-10 font-mono text-[11px] tracking-[0.16em] text-fg-tertiary uppercase'>
            Specify{' '}
            <span className='text-accent-strong' aria-hidden='true'>
              →
            </span>{' '}
            Architect{' '}
            <span className='text-accent-strong' aria-hidden='true'>
              →
            </span>{' '}
            Build{' '}
            <span className='text-accent-strong' aria-hidden='true'>
              →
            </span>{' '}
            Verify
          </p>
        </Reveal>
      </div>
    </section>
  );
}
