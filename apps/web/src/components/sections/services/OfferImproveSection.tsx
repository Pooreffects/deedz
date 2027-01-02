'use client';

import { AnimatePresence, motion, useInView } from 'framer-motion';
import { useRef, useState, type KeyboardEvent } from 'react';
import { PROJECT_ENQUIRY_MAILTO } from '@/content/contact';
import { Reveal, usePrefersReducedMotion } from '../home/Reveal';

const EASE = [0.16, 1, 0.3, 1] as const;

const LAYERS = [
  {
    label: 'INTERFACE',
    note: 'what users see and touch',
    detail: 'What users see and touch, assessed for clarity and consistency before anything behind it changes.',
    y: 36,
  },
  {
    label: 'APPLICATION LOGIC',
    note: 'workflows and rules',
    detail: 'Workflows and business rules, where most change risk actually lives, and where verification pays off.',
    y: 124,
  },
  {
    label: 'SERVICES & DATA',
    note: 'systems of record',
    detail: 'Systems of record and core services, changed carefully, with each boundary verified.',
    y: 212,
  },
  {
    label: 'EXTERNAL SYSTEMS',
    note: 'integrations',
    detail: 'Integrations mapped and tested, so failures are handled deliberately instead of discovered in production.',
    y: 300,
  },
];

function StackDiagram() {
  const reduceMotion = usePrefersReducedMotion();
  const svgRef = useRef<SVGSVGElement>(null);
  const inView = useInView(svgRef, { once: false, margin: '-60px' });
  const [selected, setSelected] = useState<number | null>(null);
  const showAmbient = inView && !reduceMotion;

  const onKeyDown = (index: number) => (event: KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setSelected(index);
    }
  };

  return (
    <>
      <svg
        key={reduceMotion ? 'reduced' : 'full'}
        ref={svgRef}
        viewBox='0 0 720 400'
        role='group'
        aria-labelledby='stack-diagram-title stack-diagram-desc'
        className='h-auto w-full'
      >
        <title id='stack-diagram-title'>Full-stack system layers</title>
        <desc id='stack-diagram-desc'>
          Four connected layers (interface, application logic, services and data, external
          systems), with data flowing down between them and each boundary verified. Select a
          layer to read its role.
        </desc>

        {LAYERS.map((layer, i) => {
          const isSelected = selected === i;
          const dimmed = selected !== null && !isSelected;
          return (
            <motion.g
              key={layer.label}
              role='button'
              tabIndex={0}
              aria-pressed={isSelected}
              aria-label={`${layer.label}: ${layer.note}`}
              onClick={() => setSelected(i)}
              onKeyDown={onKeyDown(i)}
              className='group cursor-pointer'
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.13, ease: EASE }}
            >
              <g style={{ opacity: dimmed ? 0.45 : 1 }} className='transition-opacity duration-200'>
                <rect
                  x='170'
                  y={layer.y}
                  width='380'
                  height='56'
                  rx='4'
                  fill='var(--elevated)'
                  stroke={isSelected ? 'var(--accent-strong)' : 'var(--border-strong)'}
                  strokeWidth={isSelected ? 2 : 1.5}
                  className='transition-all duration-200 group-hover:stroke-[var(--accent-strong)] group-focus-visible:stroke-[var(--accent-strong)]'
                />
                <text x='196' y={layer.y + 27} fontSize='14' letterSpacing='1.5' fill='var(--fg)' className='font-mono'>
                  {layer.label}
                </text>
                <text
                  x='196'
                  y={layer.y + 46}
                  fontSize='11'
                  fill='var(--fg-secondary)'
                  className='font-mono hidden sm:block'
                >
                  {layer.note}
                </text>
                <circle cx='152' cy={layer.y + 28} r='4' fill='var(--accent-strong)' />
              </g>
            </motion.g>
          );
        })}

        {/* connectors with downward flow + travelling signals */}
        <g aria-hidden='true'>
          {[92, 180, 268].map((y, i) => {
            const active = selected === i || selected === i + 1;
            return (
              <g key={y}>
                <motion.line
                  x1='360'
                  y1={y}
                  x2='360'
                  y2={y + 32}
                  stroke={active ? 'var(--accent-strong)' : 'var(--accent-strong)'}
                  strokeOpacity={active ? 1 : 0.55}
                  strokeWidth={active ? 2 : 1.5}
                  strokeDasharray='4 3'
                  initial={reduceMotion ? false : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: 0.35 + i * 0.13, ease: EASE }}
                  className='transition-all duration-200'
                />
                <path
                  d={`M354 ${y + 24} L360 ${y + 33} L366 ${y + 24}`}
                  fill='none'
                  stroke='var(--accent-strong)'
                  strokeOpacity={active ? 1 : 0.55}
                  strokeWidth={active ? 2 : 1.5}
                />
                {showAmbient ? (
                  <circle r='3.5' fill='var(--accent-strong)' opacity='0' aria-hidden='true'>
                    <animate
                      attributeName='opacity'
                      values='0;1;1;0'
                      keyTimes='0;0.15;0.85;1'
                      dur='1.1s'
                      begin={`${0.55 + i * 0.13}s`}
                      fill='freeze'
                    />
                    <animateMotion
                      dur='1.1s'
                      begin={`${0.55 + i * 0.13}s`}
                      fill='freeze'
                      path={`M360 ${y} V${y + 32}`}
                    />
                  </circle>
                ) : null}
              </g>
            );
          })}
        </g>

        {/* boundary-verification annotation resolves last, then stays settled */}
        <motion.g
          aria-hidden='true'
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 1.05, ease: EASE }}
        >
          <text x='578' y='204' fontSize='11' letterSpacing='1.5' fill='var(--fg-secondary)' className='font-mono hidden md:block'>
            VERIFY EACH
          </text>
          <text x='578' y='222' fontSize='11' letterSpacing='1.5' fill='var(--fg-secondary)' className='font-mono hidden md:block'>
            BOUNDARY
          </text>
          <path d='M566 196 V262' stroke='var(--border-strong)' strokeDasharray='3 4' fill='none' className='hidden md:block' />
          <circle cx='566' cy='196' r='3' fill='var(--accent-strong)' className='hidden md:block' />
          <circle cx='566' cy='262' r='3' fill='var(--accent-strong)' className='hidden md:block' />
        </motion.g>
      </svg>

      <p aria-live='polite' className='mt-4 min-h-10 text-sm leading-relaxed text-fg-secondary'>
        {selected !== null ? (
          <>
            <span className='font-mono text-[11px] tracking-[0.14em] text-accent-strong uppercase'>
              {LAYERS[selected].label}
            </span>{' '}
            : {LAYERS[selected].detail}
          </>
        ) : (
          <span className='font-mono text-[11px] tracking-[0.14em] text-fg-tertiary uppercase'>
            Select a layer to read its role
          </span>
        )}
      </p>
    </>
  );
}

const STAGES = [
  ['Assess', 'How the interface, logic, data and integrations really fit together.'],
  ['Plan', 'A prioritised improvement plan against explicit acceptance criteria.'],
  ['Improve', 'Extension and restructuring, implemented and verified step by step.'],
] as const;

export function OfferImproveSection() {
  const [journeyOpen, setJourneyOpen] = useState(false);
  const reduceMotion = usePrefersReducedMotion();
  return (
    <section id='improve' className='light bg-bg text-fg'>
      <div className='page-shell py-28 md:py-44'>
        <div className='grid items-center gap-12 lg:grid-cols-12 lg:gap-16'>
          <Reveal variant='visual' className='order-2 lg:order-1 lg:col-span-7'>
            <figure className='rounded-panel border border-border bg-surface p-5 md:p-10'>
              <StackDiagram />
              <figcaption className='mt-5 border-t border-border pt-4 font-mono text-[11px] leading-relaxed tracking-[0.12em] text-fg-tertiary uppercase'>
                Conceptual diagram: layers DEEDZ assesses and improves
              </figcaption>
            </figure>
          </Reveal>

          <div className='order-1 lg:order-2 lg:col-span-5'>
            <Reveal variant='eyebrow' className='mb-7'>
              <p className='flex items-baseline gap-3 font-mono text-label tracking-[0.18em] text-accent-strong uppercase'>
                <span className='inline-block h-px w-10 translate-y-[-3px] bg-accent-strong' aria-hidden='true' />
                <span className='text-base font-bold tracking-normal'>02</span>
                <span aria-hidden='true'>·</span> Improving existing products
              </p>
            </Reveal>
            <Reveal variant='heading' delay={0.07}>
              <h2 className='max-w-[16ch] text-balance text-[clamp(1.9rem,5vw,4rem)] leading-[1.05] font-bold tracking-[-0.03em] text-fg'>
                Better software, without the rewrite gamble.
              </h2>
            </Reveal>
            <Reveal variant='support' delay={0.14} className='mt-6'>
              <p className='measure-reading leading-copy text-fg-secondary'>
                Your product works, but every change feels risky, slow, or both.
                I first assess how the system actually fits together, then
                improves it in verified steps: no big-bang rewrites, no surprises.
              </p>
              <p className='mt-5 leading-copy text-fg-secondary'>
                <span className='font-semibold text-fg'>For:</span> teams whose
                product is successful enough to matter, and constrained enough to
                hurt.
              </p>
            </Reveal>

            <div className='mt-8'>
              <button
                type='button'
                aria-expanded={journeyOpen}
                aria-controls='improve-journey'
                onClick={() => setJourneyOpen((open) => !open)}
                className='group inline-flex min-h-11 items-center gap-2 rounded-full border border-accent-strong px-5 font-semibold text-accent-strong transition duration-200 hover:bg-accent-strong hover:text-accent-fg active:scale-[0.97]'
              >
                {journeyOpen ? 'Hide the improvement journey' : 'See the improvement journey'}
                <span
                  aria-hidden='true'
                  className={`transition-transform duration-300 ${journeyOpen ? 'rotate-180' : ''}`}
                >
                  <svg width='14' height='14' viewBox='0 0 24 24' fill='none' aria-hidden='true'>
                    <path
                      d='M5 9l7 7 7-7'
                      stroke='currentColor'
                      strokeWidth='2'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </span>
              </button>
            </div>

            <AnimatePresence initial={false}>
              {journeyOpen && (
                <motion.div
                  key='journey'
                  id='improve-journey'
                  role='region'
                  aria-label='Improvement journey: assess, prioritise, improve'
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.55, ease: EASE }}
                  className='overflow-hidden'
                >
                  <div className='relative mt-8'>
                    <svg
                      className='absolute top-3 right-[16%] left-[16%] hidden h-6 w-[68%] md:block'
                      viewBox='0 0 600 24'
                      preserveAspectRatio='none'
                      aria-hidden='true'
                    >
                      <motion.line
                        x1='0'
                        y1='12'
                        x2='600'
                        y2='12'
                        stroke='var(--accent-strong)'
                        strokeWidth='2'
                        strokeDasharray='5 5'
                        initial={reduceMotion ? false : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: reduceMotion ? 0 : 1, ease: 'easeInOut' }}
                      />
                    </svg>
                    <div
                      className='absolute top-6 bottom-6 left-[27px] w-px bg-accent-strong/40 md:hidden'
                      aria-hidden='true'
                    />
                    <ol className='relative grid gap-4 md:grid-cols-3'>
                      {STAGES.map(([term, def], i) => (
                        <motion.li
                          key={term}
                          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.45,
                            delay: reduceMotion ? 0 : 0.15 + i * 0.14,
                            ease: EASE,
                          }}
                          className='relative rounded-panel border border-border bg-surface p-5'
                        >
                          <span
                            className='absolute -top-2 left-5 h-4 w-4 rounded-full border-2 border-accent-strong bg-bg'
                            aria-hidden='true'
                          />
                          <p className='font-mono text-[11px] tracking-[0.18em] text-accent-strong uppercase'>
                            0{i + 1} · {term}
                          </p>
                          <p className='mt-3 leading-copy text-fg-secondary'>{def}</p>
                        </motion.li>
                      ))}
                    </ol>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {!journeyOpen && (
            <Reveal delay={0.08}>
              <dl className='mt-10 space-y-5'>
                {STAGES.map(([term, def]) => (
                  <div key={term} className='flex gap-4'>
                    <dt className='w-24 shrink-0 font-mono text-[11px] tracking-[0.14em] text-accent-strong uppercase'>
                      {term}
                    </dt>
                    <dd className='leading-copy text-fg-secondary'>{def}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            )}
            <Reveal delay={0.08}>
              <p className='mt-8 border-t border-border pt-5 font-mono text-[11px] leading-relaxed tracking-[0.14em] text-fg-tertiary uppercase'>
                Assessment · Improvement plan · Implementation
              </p>
              <p className='mt-8'>
                <a
                  href={PROJECT_ENQUIRY_MAILTO}
                  className='group inline-flex items-center gap-2 font-semibold text-accent-strong'
                >
                  Discuss your product
                  <span aria-hidden='true' className='transition-transform duration-200 group-hover:translate-x-1'>
                    →
                  </span>
                </a>
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
