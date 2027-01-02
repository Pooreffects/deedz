import { PROJECT_ENQUIRY_MAILTO } from '@/content/contact';
import { Reveal } from '@/components/sections/home/Reveal';

function SpecMotif() {
  return (
    <svg
      viewBox='0 0 460 300'
      role='img'
      aria-labelledby='spec-motif-title spec-motif-desc'
      className='h-auto w-full'
    >
      <title id='spec-motif-title'>Specification to verified build</title>
      <desc id='spec-motif-desc'>
        A specification document on the left connects through to build progress bars and a
        verified check mark on the right: DEEDZ work is specified first, then built and
        checked against the specification.
      </desc>

      {/* specification document */}
      <rect x='24' y='30' width='170' height='240' rx='4' fill='none' stroke='var(--border-strong)' strokeWidth='1.5' />
      <text x='44' y='68' fontSize='12' letterSpacing='2' fill='var(--accent)' className='font-mono'>
        SPEC
      </text>
      {[96, 122, 148, 174, 200].map((y, i) => (
        <line
          key={y}
          x1='44'
          y1={y}
          x2={i === 4 ? 118 : 174}
          y2={y}
          stroke='var(--fg-tertiary)'
          strokeWidth='3'
          strokeLinecap='round'
        />
      ))}
      <rect x='44' y='224' width='70' height='10' rx='2' fill='var(--accent)' opacity='0.7' />

      {/* connector */}
      <path d='M194 150 H258' stroke='var(--accent)' strokeWidth='1.5' strokeDasharray='4 4' fill='none' />
      <path d='M250 142 L262 150 L250 158' stroke='var(--accent)' strokeWidth='1.5' fill='none' />

      {/* build bars */}
      <text x='282' y='68' fontSize='12' letterSpacing='2' fill='var(--fg-secondary)' className='font-mono'>
        BUILD
      </text>
      {[
        { y: 92, w: 150 },
        { y: 128, w: 118 },
        { y: 164, w: 134 },
      ].map((bar) => (
        <g key={bar.y}>
          <rect x='282' y={bar.y} width='150' height='12' rx='2' fill='var(--surface)' stroke='var(--border)' />
          <rect x='282' y={bar.y} width={bar.w} height='12' rx='2' fill='var(--accent)' opacity='0.85' />
        </g>
      ))}

      {/* verified */}
      <circle cx='300' cy='228' r='15' fill='none' stroke='var(--success)' strokeWidth='1.5' />
      <path d='M293 228 L298 233 L308 222' stroke='var(--success)' strokeWidth='2' fill='none' strokeLinecap='round' strokeLinejoin='round' />
      <text x='326' y='233' fontSize='12' letterSpacing='2' fill='var(--fg-secondary)' className='font-mono'>
        VERIFIED
      </text>
    </svg>
  );
}
export function ServicesHero() {
  return (
    <section className='relative overflow-hidden bg-bg'>
      <div className='page-shell relative z-10 pt-36 pb-24 md:pt-44 md:pb-32'>
        <div className='grid items-center gap-12 lg:grid-cols-12 lg:gap-16'>
          <div className='min-w-0 lg:col-span-7'>
            <Reveal variant='eyebrow' className='mb-6'>
              <p className='flex items-center gap-3 font-mono text-label tracking-[0.18em] text-accent uppercase'>
                <span className='inline-block h-px w-10 bg-accent' aria-hidden='true' />
                Services
              </p>
            </Reveal>
            <Reveal variant='heading' delay={0.07}>
              <h1 className='max-w-[13ch] text-balance text-[clamp(2.75rem,7vw,5.25rem)] leading-[1.02] font-bold tracking-[-0.02em] text-fg'>
                Product engineering, from{' '}
                <span className='font-script text-[1.375em] font-semibold tracking-normal whitespace-nowrap text-accent'>
                  specification
                </span>{' '}
                to verified software.
              </h1>
            </Reveal>
            <Reveal variant='support' delay={0.14} className='mt-8'>
              <p className='measure-reading text-lead leading-copy text-fg-secondary'>
                I design, build and improve digital products. Three ways to work
                with me, each grounded in a clear specification, so you know what
                will be built, what it depends on, and how it will be checked.
              </p>
            </Reveal>
            <div className='mt-10 flex flex-wrap items-center gap-4'>
              <a
                href={PROJECT_ENQUIRY_MAILTO}
                className='inline-flex min-h-12 items-center rounded-pill bg-accent px-7 font-semibold text-accent-fg transition duration-200 hover:bg-fg active:scale-[0.97]'
              >
                Discuss a project
              </a>
              <a
                href='#how-it-works'
                className='inline-flex min-h-12 items-center rounded-pill border border-border-strong px-7 font-semibold text-fg transition-colors duration-200 hover:border-fg'
              >
                How DEEDZ works
              </a>
            </div>

          </div>

          <Reveal variant='visual' delay={0.1} className='min-w-0 lg:col-span-5'>
            <figure className='h-full rounded-panel border border-border bg-surface p-6 md:p-8'>
              <SpecMotif />
              <figcaption className='mt-5 border-t border-border pt-4 font-mono text-[11px] leading-relaxed tracking-[0.12em] text-fg-tertiary uppercase'>
                Specification → build → verified
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
