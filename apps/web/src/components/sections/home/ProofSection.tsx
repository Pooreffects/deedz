import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';

const monoText = {
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
} as const;

function TracePreview() {
  return (
    <svg
      viewBox='0 0 720 300'
      role='img'
      aria-label='Illustrative preview of an agent execution timeline with agent, model and tool lanes, including a failure and a retry.'
      className='h-auto w-full'
    >
      {/* vertical time grid */}
      {[180, 310, 440, 570, 700].map((x) => (
        <line key={x} x1={x} y1={28} x2={x} y2={252} stroke='var(--border)' strokeWidth='1' />
      ))}

      {/* lane labels */}
      <text x='8' y='74' fontSize='12' letterSpacing='2' fill='var(--fg-secondary)' style={monoText}>
        AGENT
      </text>
      <text x='8' y='144' fontSize='12' letterSpacing='2' fill='var(--fg-secondary)' style={monoText}>
        MODEL
      </text>
      <text x='8' y='214' fontSize='12' letterSpacing='2' fill='var(--fg-secondary)' style={monoText}>
        TOOL
      </text>

      {/* parent-child connectors */}
      <path d='M250 72 V132' stroke='var(--border-strong)' strokeDasharray='3 4' fill='none' />
      <path d='M300 142 V202' stroke='var(--border-strong)' strokeDasharray='3 4' fill='none' />
      <path d='M470 142 V202' stroke='var(--border-strong)' strokeDasharray='3 4' fill='none' />

      {/* agent span */}
      <rect x='180' y='58' width='500' height='14' rx='2' fill='var(--success)' opacity='0.85' />
      <rect x='176' y='62' width='8' height='8' transform='rotate(45 180 66)' fill='var(--fg)' />

      {/* model spans */}
      <rect x='250' y='128' width='190' height='14' rx='2' fill='var(--fg-secondary)' />
      <rect x='470' y='128' width='150' height='14' rx='2' fill='var(--fg-secondary)' />

      {/* tool span (success) */}
      <rect x='300' y='198' width='120' height='14' rx='2' fill='var(--success)' />

      {/* tool span (failure) */}
      <rect x='500' y='198' width='100' height='14' rx='2' fill='var(--error)' />
      <text x='500' y='190' fontSize='13' fill='var(--error)' style={monoText}>
        × FAILED
      </text>

      {/* retry span */}
      <rect
        x='620'
        y='198'
        width='64'
        height='14'
        rx='2'
        fill='none'
        stroke='var(--accent)'
        strokeDasharray='4 3'
      />
      <path
        d='M600 218 C 612 232, 628 234, 646 226'
        stroke='var(--accent)'
        fill='none'
        strokeWidth='1.5'
      />

      {/* time axis */}
      <text x='180' y='282' fontSize='11' fill='var(--fg-tertiary)' style={monoText}>
        0s
      </text>
      <text x='430' y='282' fontSize='11' fill='var(--fg-tertiary)' style={monoText}>
        3s
      </text>
      <text x='668' y='282' fontSize='11' fill='var(--fg-tertiary)' style={monoText}>
        6s
      </text>
    </svg>
  );
}

export function ProofSection() {
  return (
    <section id='playground' className='border-t border-border bg-surface'>
      <div className='page-shell py-24 md:py-36'>
        <div className='grid items-center gap-12 lg:grid-cols-12 lg:gap-16'>
          <div className='lg:col-span-5'>
            <SectionHeading
              eyebrow='The Playground: in development'
              title='Proof, not promises.'
              intro='I’m building an Agent Trace Explorer: a deterministic, viewer-only instrument for exploring recorded agent execution, with timelines, lanes, failures and retries, and an inspector for every event.'
            />
            <Reveal delay={0.1}>
              <p className='measure-reading mt-6 leading-copy text-fg-secondary'>
                No backend, no live runs, no invented telemetry. Recorded fixtures
                you can step through frame by frame. It is the same discipline I bring
                to client work, made inspectable.
              </p>
              <p className='mt-8 inline-flex items-center gap-2 rounded-pill border border-accent px-4 py-2 font-mono text-[11px] tracking-[0.16em] text-accent uppercase'>
                <span className='h-1.5 w-1.5 rounded-full bg-accent' aria-hidden='true' />
                Agent Trace Explorer: in development
              </p>
            </Reveal>
          </div>

          <Reveal variant='visual' delay={0.08} className='lg:col-span-7'>
            <figure className='rounded-panel border border-border bg-bg p-5 md:p-8'>
              <TracePreview />
              <figcaption className='mt-5 border-t border-border pt-4 font-mono text-[11px] leading-relaxed tracking-[0.12em] text-fg-tertiary uppercase'>
                Illustrative preview, not live data
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
