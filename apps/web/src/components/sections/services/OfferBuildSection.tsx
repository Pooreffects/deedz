'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState, type KeyboardEvent } from 'react';
import { PROJECT_ENQUIRY_MAILTO } from '@/content/contact';
import { Reveal, usePrefersReducedMotion } from '../home/Reveal';

const EASE = [0.16, 1, 0.3, 1] as const;

const LAYERS = [
  {
    label: 'SPECIFICATION',
    note: 'requirements agreed',
    detail: 'Requirements, workflows and constraints written down and agreed: the contract everything else is measured against.',
    y: 44,
  },
  {
    label: 'ARCHITECTURE',
    note: 'boundaries decided',
    detail: 'System boundaries, data flow and integrations decided explicitly, before they become expensive to change.',
    y: 108,
  },
  {
    label: 'APPLICATION',
    note: 'built in verified steps',
    detail: 'Interface and application engineered against the specification, in reviewable steps.',
    y: 172,
  },
  {
    label: 'VERIFICATION',
    note: 'tested against the spec',
    detail: 'Work tested against the agreed acceptance criteria, with evidence rather than assurances.',
    y: 236,
  },
];

function ArchitectureDiagram() {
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

  const scattered = [
    { x: 30, y: 52, r: 22 },
    { x: 96, y: 96, r: 16 },
    { x: 44, y: 158, r: 20 },
    { x: 120, y: 196, r: 14 },
    { x: 70, y: 240, r: 18 },
  ];

  return (
    <>
      <svg
        key={reduceMotion ? 'reduced' : 'full'}
        ref={svgRef}
        viewBox='0 0 720 340'
        role='group'
        aria-labelledby='arch-diagram-title arch-diagram-desc'
        className='h-auto w-full'
      >
        <title id='arch-diagram-title'>From unstructured idea to structured system</title>
        <desc id='arch-diagram-desc'>
          Disconnected fragments on the left resolve, through a specification, into a structured
          four-layer system on the right. Select a layer (Specification, Architecture,
          Application or Verification) to read its role.
        </desc>

        <text x='28' y='32' fontSize='12' letterSpacing='2' fill='var(--fg-tertiary)' className='font-mono' aria-hidden='true'>
          AN IDEA, UNSTRUCTURED
        </text>

        <g aria-hidden='true'>
          {scattered.map((node, i) => (
            <motion.g
              key={i}
              className='group'
              initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
            >
              <rect
                x={node.x}
                y={node.y}
                width={node.r * 2}
                height={node.r * 2}
                rx={i % 2 ? node.r : 3}
                transform={`rotate(${i % 2 ? 18 : -10} ${node.x + node.r} ${node.y + node.r})`}
                fill='none'
                stroke='var(--border-strong)'
                strokeWidth='1.5'
                className='transition-colors duration-200 group-hover:stroke-[var(--accent)]'
              />
            </motion.g>
          ))}
        </g>

        {/* resolving arrow */}
        <g aria-hidden='true'>
          <motion.path
            d='M190 170 C 250 140, 300 190, 360 168'
            fill='none'
            stroke='var(--accent)'
            strokeWidth='2'
            initial={reduceMotion ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
          />
          <path d='M352 156 L366 167 L352 180' fill='none' stroke='var(--accent)' strokeWidth='2' />
          {showAmbient ? (
            <circle r='4' fill='var(--accent)' opacity='0' aria-hidden='true'>
              <animate
                attributeName='opacity'
                values='0;1;1;0'
                keyTimes='0;0.12;0.85;1'
                dur='1.4s'
                begin='1.25s'
                fill='freeze'
              />
              <animateMotion
                dur='1.4s'
                begin='1.25s'
                fill='freeze'
                path='M190 170 C 250 140, 300 190, 360 168'
              />
            </circle>
          ) : null}
        </g>

        <text x='392' y='16' fontSize='11' letterSpacing='2' fill='var(--accent)' className='font-mono' aria-hidden='true'>
          A STRUCTURED SYSTEM
        </text>

        {/* spine connectors between layers */}
        <g aria-hidden='true'>
          {[0, 1, 2].map((i) => {
            const active = selected === i || selected === i + 1;
            return (
              <line
                key={i}
                x1='416'
                y1={LAYERS[i].y + 2}
                x2='416'
                y2={LAYERS[i + 1].y + 2}
                stroke={active ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth={active ? 2 : 1.5}
                strokeDasharray={active ? undefined : '3 5'}
                className='transition-all duration-200'
              />
            );
          })}
        </g>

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
              initial={reduceMotion ? false : { opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.55 + i * 0.16, ease: EASE }}
            >
              <g style={{ opacity: dimmed ? 0.45 : 1 }} className='transition-opacity duration-200'>
                <rect
                  x='440'
                  y={layer.y - 20}
                  width='250'
                  height='44'
                  rx='4'
                  fill={isSelected ? 'var(--elevated)' : 'var(--surface)'}
                  stroke={isSelected ? 'var(--accent)' : 'var(--border-strong)'}
                  strokeWidth={isSelected ? 2 : 1.5}
                  className='transition-all duration-200 group-hover:fill-[var(--elevated)] group-focus-visible:stroke-[var(--accent)]'
                />
                <circle cx='416' cy={layer.y + 2} r='5' fill='var(--accent)' />
                <text x='458' y={layer.y + 7} fontSize='13' letterSpacing='1.5' fill='var(--fg)' className='font-mono'>
                  {layer.label}
                </text>
                <text
                  x='462'
                  y={layer.y + 42}
                  fontSize='11'
                  fill='var(--fg-tertiary)'
                  className='font-mono hidden sm:block'
                >
                  {layer.note}
                </text>
              </g>
            </motion.g>
          );
        })}
      </svg>

      <p aria-live='polite' className='mt-4 min-h-10 text-sm leading-relaxed text-fg-secondary'>
        {selected !== null ? (
          <>
            <span className='font-mono text-[11px] tracking-[0.14em] text-accent uppercase'>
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

export function OfferBuildSection() {
  return (
    <section id='build' className='border-t border-border bg-bg'>
      <div className='page-shell py-28 md:py-44'>
        <div className='grid gap-12 lg:grid-cols-12 lg:gap-16'>
          <div className='lg:col-span-5'>
            <Reveal variant='eyebrow' className='mb-7'>
              <p className='flex items-baseline gap-3 font-mono text-label tracking-[0.18em] text-accent uppercase'>
                <span className='inline-block h-px w-10 translate-y-[-3px] bg-accent' aria-hidden='true' />
                <span className='text-base font-bold tracking-normal'>01</span>
                <span aria-hidden='true'>·</span> New product engineering
              </p>
            </Reveal>
            <Reveal variant='heading' delay={0.07}>
              <h2 className='max-w-[16ch] text-balance text-[clamp(1.9rem,5vw,4rem)] leading-[1.05] font-bold tracking-[-0.03em] text-fg'>
                From first specification to software people rely on.
              </h2>
            </Reveal>
            <Reveal variant='support' delay={0.14} className='mt-6'>
              <p className='measure-reading leading-copy text-fg-secondary'>
                You have a product to bring into the world, but no team to build
                it. I take the idea through definition, architecture and
                full-stack build, so what ships matches what was agreed, checked
                against the specification at every step.
              </p>
              <p className='mt-5 leading-copy text-fg-secondary'>
                <span className='font-semibold text-fg'>For:</span> founders and teams
                starting something new, where getting the foundations right matters
                more than getting to market first at any cost.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <dl className='mt-10 space-y-5'>
                {[
                  ['Define', 'Workflows, requirements and constraints written down before build begins.'],
                  ['Architect', 'System boundaries, data and integrations decided explicitly.'],
                  ['Build', 'Interface and application engineered against the spec, in verified steps.'],
                ].map(([term, def]) => (
                  <div key={term} className='flex gap-4'>
                    <dt className='w-24 shrink-0 font-mono text-[11px] tracking-[0.14em] text-accent uppercase'>
                      {term}
                    </dt>
                    <dd className='leading-copy text-fg-secondary'>{def}</dd>
                  </div>
                ))}
              </dl>
              <p className='mt-8 border-t border-border pt-5 font-mono text-[11px] leading-relaxed tracking-[0.14em] text-fg-tertiary uppercase'>
                Specification · Architecture · Build · Launch readiness
              </p>
              <p className='mt-8'>
                <a
                  href={PROJECT_ENQUIRY_MAILTO}
                  className='group inline-flex items-center gap-2 font-semibold text-accent'
                >
                  Discuss a new product
                  <span aria-hidden='true' className='transition-transform duration-200 group-hover:translate-x-1'>
                    →
                  </span>
                </a>
              </p>
            </Reveal>
          </div>

          <Reveal variant='visual' delay={0.1} className='lg:col-span-7'>
            <figure className='rounded-panel border border-border bg-surface p-5 md:p-10'>
              <ArchitectureDiagram />
              <figcaption className='mt-5 border-t border-border pt-4 font-mono text-[11px] leading-relaxed tracking-[0.12em] text-fg-tertiary uppercase'>
                Conceptual diagram: how DEEDZ structures new product work
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
