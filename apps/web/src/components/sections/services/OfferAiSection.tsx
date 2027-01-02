'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState, type KeyboardEvent } from 'react';
import { PROJECT_ENQUIRY_MAILTO } from '@/content/contact';
import { Reveal, usePrefersReducedMotion } from '../home/Reveal';
import { SectionHeading } from '../home/SectionHeading';

const EASE = [0.16, 1, 0.3, 1] as const;

const NODES = [
  {
    label: 'INPUT &',
    label2: 'CONTEXT',
    x: 21,
    note: 'your data',
    detail: 'Your data and workflow context, supplied deliberately. The model only sees what this step needs.',
  },
  {
    label: 'ORCHESTRATION',
    label2: '',
    x: 161,
    note: 'the rules',
    detail: 'The rules of the step: what to do, in what order, with which tools. Explicit, not improvised.',
  },
  {
    label: 'MODEL & TOOLS',
    label2: '',
    x: 301,
    note: 'controlled',
    detail: 'The model calls tools and reasons over their results, in an exchange that stays inside the rules you set.',
  },
  {
    label: 'OUTPUT',
    label2: '',
    x: 441,
    note: 'draft or action',
    detail: 'A draft, an answer or an action, treated as unverified until it passes validation.',
  },
  {
    label: 'VALIDATION',
    label2: '',
    x: 581,
    note: 'checked first',
    detail: 'Outputs are checked against criteria before they ship; if they fail, revision loops back to orchestration.',
  },
];

const LOOP_PATH = 'M640 128 V176 Q640 192 624 192 H236 Q220 192 220 176 V134';

function AiWorkflowDiagram() {
  const reduceMotion = usePrefersReducedMotion();
  const svgRef = useRef<SVGSVGElement>(null);
  const inView = useInView(svgRef, { once: false, margin: '-60px' });
  const [selected, setSelected] = useState<number | null>(null);
  const showSignals = inView && !reduceMotion;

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
        viewBox='0 0 720 244'
        role='group'
        aria-labelledby='ai-diagram-title ai-diagram-desc'
        className='h-auto w-full'
      >
        <title id='ai-diagram-title'>Validated AI workflow</title>
        <desc id='ai-diagram-desc'>
          Input and context flow through orchestration to a model connected to tools, producing
          output that passes a validation step before it ships; a dashed loop returns to
          orchestration for revision until it passes. Select a stage to read its role.
        </desc>

        <defs>
          <marker
            id='ai-arrow'
            markerWidth='9'
            markerHeight='9'
            refX='7'
            refY='3.5'
            orient='auto'
          >
            <path d='M0 0 L8 3.5 L0 7 Z' fill='var(--accent)' />
          </marker>
          <marker
            id='ai-arrow-loop'
            markerWidth='9'
            markerHeight='9'
            refX='7'
            refY='3.5'
            orient='auto'
          >
            <path d='M0 0 L8 3.5 L0 7 Z' fill='var(--border-strong)' />
          </marker>
        </defs>

        {/* one finite signal along the main flow (behind modules, visible in the gaps) */}
        {showSignals ? (
          <circle r='3.5' fill='var(--accent)' opacity='0' aria-hidden='true'>
            <animate
              attributeName='opacity'
              values='0;1;1;0'
              keyTimes='0;0.08;0.92;1'
              dur='2.4s'
              begin='0.8s'
              fill='freeze'
            />
            <animateMotion dur='2.4s' begin='0.8s' fill='freeze' path='M144 82 H574' />
          </circle>
        ) : null}

        {/* flow connectors with aligned arrowheads */}
        <g aria-hidden='true'>
          {[143, 283, 423, 563].map((x, i) => {
            const active = selected === i || selected === i + 1;
            return (
              <motion.line
                key={x}
                x1={x}
                y1={82}
                x2={x + 14}
                y2={82}
                stroke='var(--accent)'
                strokeOpacity={active ? 1 : 0.75}
                strokeWidth={active ? 2 : 1.5}
                markerEnd='url(#ai-arrow)'
                initial={reduceMotion ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: 0.35 + i * 0.15, ease: EASE }}
                className='transition-all duration-200'
              />
            );
          })}
        </g>

        {/* revision loop: orthogonal route with rounded corners */}
        <g aria-hidden='true'>
          <motion.path
            d={LOOP_PATH}
            fill='none'
            stroke='var(--border-strong)'
            strokeWidth='1.5'
            strokeDasharray='4 4'
            markerEnd='url(#ai-arrow-loop)'
            initial={reduceMotion ? false : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.1, delay: 1.0, ease: EASE }}
          />
          <text x='356' y='214' fontSize='11' letterSpacing='1.5' fill='var(--fg-tertiary)' className='font-mono hidden sm:block'>
            REVISE UNTIL IT PASSES
          </text>
          {showSignals ? (
            <circle r='3.5' fill='var(--accent)' opacity='0' aria-hidden='true'>
              <animate
                attributeName='opacity'
                values='0;1;1;0'
                keyTimes='0;0.1;0.9;1'
                dur='2.6s'
                begin='1.8s'
                fill='freeze'
              />
              <animateMotion dur='2.6s' begin='1.8s' fill='freeze' path={LOOP_PATH} />
            </circle>
          ) : null}
        </g>

        {NODES.map((node, i) => {
          const isSelected = selected === i;
          const dimmed = selected !== null && !isSelected;
          const twoLineLabel = node.label2 !== '';
          const dividerY = twoLineLabel ? 88 : 74;
          const noteY = dividerY + 18;
          return (
            <motion.g
              key={node.label}
              role='button'
              tabIndex={0}
              aria-pressed={isSelected}
              aria-label={`${node.label} ${node.label2}: ${node.note}`}
              onClick={() => setSelected(i)}
              onKeyDown={onKeyDown(i)}
              className='group cursor-pointer'
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.15, ease: EASE }}
            >
              <g style={{ opacity: dimmed ? 0.45 : 1 }} className='transition-opacity duration-200'>
                <rect
                  x={node.x}
                  y={36}
                  width='118'
                  height='92'
                  rx='6'
                  fill={isSelected ? 'var(--elevated)' : 'var(--surface)'}
                  stroke={isSelected || i === 4 ? 'var(--accent)' : 'var(--border-strong)'}
                  strokeWidth={isSelected ? 2 : 1.5}
                  className='transition-all duration-200 group-hover:fill-[var(--elevated)] group-focus-visible:stroke-[var(--accent)]'
                />

                {/* label + index */}
                <text x={node.x + 12} y='60' fontSize='11' letterSpacing='0.5' fill='var(--fg)' className='font-mono'>
                  {node.label}
                </text>
                {node.label2 ? (
                  <text x={node.x + 12} y='76' fontSize='11' letterSpacing='0.5' fill='var(--fg)' className='font-mono'>
                    {node.label2}
                  </text>
                ) : null}
                <text
                  x={node.x + 106}
                  y='118'
                  textAnchor='end'
                  fontSize='10'
                  fill='var(--fg-tertiary)'
                  className='font-mono'
                >
                  {String(i + 1).padStart(2, '0')}
                </text>

                <line
                  x1={node.x + 12}
                  y1={dividerY}
                  x2={node.x + 106}
                  y2={dividerY}
                  stroke='var(--border)'
                />

                {i === 2 ? (
                  <>
                    <text x={node.x + 12} y={noteY} fontSize='10.5' fill='var(--fg-secondary)' className='font-mono'>
                      MODEL
                    </text>
                    <text x={node.x + 12} y={noteY + 16} fontSize='10.5' fill='var(--fg-secondary)' className='font-mono'>
                      TOOLS
                    </text>
                    {/* exchange arrows */}
                    <path d={`M${node.x + 78} ${noteY - 4} H${node.x + 98}`} stroke='var(--accent)' strokeWidth='1.5' fill='none' />
                    <path d={`M${node.x + 94} ${noteY - 7} L${node.x + 100} ${noteY - 4} L${node.x + 94} ${noteY - 1} Z`} fill='var(--accent)' />
                    <path d={`M${node.x + 98} ${noteY + 12} H${node.x + 78}`} stroke='var(--accent)' strokeWidth='1.5' fill='none' opacity='0.65' />
                    <path d={`M${node.x + 82} ${noteY + 9} L${node.x + 76} ${noteY + 12} L${node.x + 82} ${noteY + 15} Z`} fill='var(--accent)' opacity='0.65' />
                    {showSignals ? (
                      <g aria-hidden='true'>
                        <circle r='2.5' fill='var(--accent)' opacity='0'>
                          <animate
                            attributeName='opacity'
                            values='0;1;1;0'
                            keyTimes='0;0.15;0.85;1'
                            dur='1.5s'
                            begin='1.05s'
                            fill='freeze'
                          />
                          <animateMotion dur='1.5s' begin='1.05s' fill='freeze' path={`M${node.x + 78} ${noteY - 4} H${node.x + 98}`} />
                        </circle>
                        <circle r='2.5' fill='var(--accent)' opacity='0'>
                          <animate
                            attributeName='opacity'
                            values='0;0.65;0.65;0'
                            keyTimes='0;0.15;0.85;1'
                            dur='1.5s'
                            begin='1.4s'
                            fill='freeze'
                          />
                          <animateMotion dur='1.5s' begin='1.4s' fill='freeze' path={`M${node.x + 98} ${noteY + 12} H${node.x + 78}`} />
                        </circle>
                      </g>
                    ) : null}
                  </>
                ) : (
                  <text
                    x={node.x + 12}
                    y={noteY}
                    fontSize='10.5'
                    fill='var(--fg-tertiary)'
                    className='font-mono hidden md:block'
                  >
                    {node.note}
                  </text>
                )}

                {i === 4 ? (
                  /* Validation check draws in as the final beat of the sequence */
                  <motion.path
                    aria-hidden='true'
                    d={`M${node.x + 16} 106 L${node.x + 24} 114 L${node.x + 38} 100`}
                    stroke='var(--accent)'
                    strokeWidth='2'
                    fill='none'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    initial={reduceMotion ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.4, delay: 1.1, ease: EASE }}
                  />
                ) : null}
              </g>
            </motion.g>
          );
        })}
      </svg>

      <p aria-live='polite' className='mt-4 min-h-10 text-sm leading-relaxed text-fg-secondary'>
        {selected !== null ? (
          <>
            <span className='font-mono text-[11px] tracking-[0.14em] text-accent uppercase'>
              {NODES[selected].label} {NODES[selected].label2}
            </span>{' '}
            : {NODES[selected].detail}
          </>
        ) : (
          <span className='font-mono text-[11px] tracking-[0.14em] text-fg-tertiary uppercase'>
            Select a stage to read its role
          </span>
        )}
      </p>
    </>
  );
}

export function OfferAiSection() {
  return (
    <section id='ai' className='border-t border-border bg-bg'>
      <div className='page-shell py-28 md:py-44'>
        <div className='grid gap-10 lg:grid-cols-12 lg:gap-16'>
          <div className='lg:col-span-7'>
            <SectionHeading
              eyebrow='03 · Practical AI capabilities'
              title='AI, integrated like engineering.'
              intro='AI features often shine in demos and stall in products. I integrate models and tools into real workflows with defined inputs, failure handling and a validation step: the same discipline as any other system.'
            />
          </div>
          <div className='lg:col-span-5'>
            <Reveal delay={0.08}>
              <p className='leading-copy text-fg-secondary'>
                <span className='font-semibold text-fg'>For:</span> founders and teams
                who want AI inside their product or operations (assistants,
                document workflows, agent-assisted processes) without betting
                the product on a chatbot demo.
              </p>
              <dl className='mt-8 space-y-5'>
                {[
                  ['Connect', 'Your models, tools and data, wired into the workflow where they help.'],
                  ['Constrain', 'Explicit inputs, outputs and failure behaviour, with no open-ended improvisation.'],
                  ['Verify', 'Outputs checked before they ship; revision built into the loop.'],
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
                AI integration · Agent workflows · Verification
              </p>
              <p className='mt-8'>
                <a
                  href={PROJECT_ENQUIRY_MAILTO}
                  className='group inline-flex items-center gap-2 font-semibold text-accent'
                >
                  Discuss an AI capability
                  <span aria-hidden='true' className='transition-transform duration-200 group-hover:translate-x-1'>
                    →
                  </span>
                </a>
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal variant='visual' delay={0.1}>
          <figure className='mt-16 rounded-panel border border-border bg-surface p-5 md:mt-24 md:p-10'>
            <AiWorkflowDiagram />
            <figcaption className='mt-5 border-t border-border pt-4 font-mono text-[11px] leading-relaxed tracking-[0.12em] text-fg-tertiary uppercase'>
              Conceptual diagram: a validated AI workflow, not a live system
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
