'use client';

import { SPAN_STATE_LABEL, spanState, type TraceEvent, type TraceRun, type TraceSpan } from '@/types/trace';
import type { Selection } from './Timeline';

const STATE_META = {
  success: { glyph: '✓', classes: 'border-success/40 bg-success/10 text-success-fg' },
  failure: { glyph: '×', classes: 'border-error/40 bg-error/10 text-error' },
  retry: { glyph: '↻', classes: 'border-dashed border-accent/50 bg-accent/10 text-accent' },
} as const;

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className='grid grid-cols-[92px_1fr] items-baseline gap-3 border-t border-border py-2.5 sm:grid-cols-[110px_1fr] first:border-t-0'>
      <dt className='font-mono text-[10px] tracking-[0.14em] text-fg-tertiary uppercase'>{label}</dt>
      <dd className='min-w-0 text-sm leading-relaxed text-fg'>{children}</dd>
    </div>
  );
}

function Preview({ label, value }: { label: string; value?: string }) {
  return (
    <div>
      <p className='font-mono text-[10px] tracking-[0.14em] text-fg-tertiary uppercase'>{label}</p>
      <p className='mt-1.5 rounded-card border border-border bg-bg px-3 py-2 font-mono text-[12px] leading-relaxed break-words text-fg-secondary'>
        {value ?? 'Not recorded.'}
      </p>
    </div>
  );
}

interface InspectorProps {
  run: TraceRun;
  selection: Exclude<Selection, null>;
  onSelectSpan: (id: string) => void;
}

export function Inspector({ run, selection, onSelectSpan }: InspectorProps) {
  const spansById = new Map(run.spans.map((s) => [s.id, s]));

  if (selection.kind === 'event') {
    const event: TraceEvent | undefined = run.events.find((e) => e.id === selection.id);
    const span = event ? spansById.get(event.spanId) : undefined;
    if (!event || !span) return <p className='text-sm text-fg-secondary'>Select a span or event to inspect it.</p>;
    return (
      <div>
        <p className='font-mono text-[10px] tracking-[0.18em] text-accent uppercase'>Event · {event.kind}</p>
        <h3 className='mt-2 text-lg leading-snug font-semibold text-fg'>{event.message ?? `${event.kind} event`}</h3>
        <dl className='mt-4'>
          <Row label='Kind'>{event.kind}</Row>
          <Row label='Timestamp'>t = {event.timestamp} ticks</Row>
          <Row label='Span'>
            <button
              type='button'
              onClick={() => onSelectSpan(span.id)}
              className='font-medium text-accent underline-offset-4 transition-colors hover:text-fg focus-visible:rounded-sm'
            >
              {span.name}
            </button>{' '}
            <span className='font-mono text-[12px] text-fg-tertiary'>{span.operation}</span>
          </Row>
          {event.message ? <Row label='Message'>{event.message}</Row> : null}
          {event.metadata ? (
            <Row label='Metadata'>
              <span className='font-mono text-[12px] break-words text-fg-secondary'>{JSON.stringify(event.metadata)}</span>
            </Row>
          ) : null}
        </dl>
      </div>
    );
  }

  const span: TraceSpan | undefined = spansById.get(selection.id);
  if (!span) return <p className='text-sm text-fg-secondary'>Select a span or event to inspect it.</p>;
  const state = spanState(span);
  const meta = STATE_META[state];
  const parent = span.parentId ? spansById.get(span.parentId) : undefined;
  const retryTarget = span.retryOf ? spansById.get(span.retryOf) : undefined;
  const related = run.events.filter((e) => e.spanId === span.id);

  return (
    <div>
      <div className='flex flex-wrap items-center gap-3'>
        <h3 className='text-lg leading-snug font-semibold text-fg'>{span.name}</h3>
        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.12em] uppercase ${meta.classes}`}>
          <span aria-hidden='true'>{meta.glyph}</span> {SPAN_STATE_LABEL[state]}
        </span>
      </div>
      <p className='mt-1.5 font-mono text-[12px] text-fg-tertiary'>{span.operation}</p>

      <dl className='mt-4'>
        <Row label='Lane'>{span.lane}</Row>
        <Row label='Status'>
          {meta.glyph} {SPAN_STATE_LABEL[state]}
        </Row>
        <Row label='Start / End'>
          <span className='font-mono text-[13px]'>t {span.startOffset} → {span.endOffset}</span>
        </Row>
        <Row label='Duration'>
          <span className='font-mono text-[13px]'>{span.endOffset - span.startOffset} ticks</span>
        </Row>
        <Row label='Parent'>
          {parent ? (
            <button type='button' onClick={() => onSelectSpan(parent.id)} className='font-medium text-accent underline-offset-4 transition-colors hover:text-fg focus-visible:rounded-sm'>
              {parent.name}
            </button>
          ) : (
            <span className='text-fg-tertiary'>Root span (no parent)</span>
          )}
        </Row>
        {span.retryOf ? (
          <Row label='Retry of'>
            {retryTarget ? (
              <button type='button' onClick={() => onSelectSpan(retryTarget.id)} className='text-left font-medium text-accent underline-offset-4 transition-colors hover:text-fg focus-visible:rounded-sm'>
                {retryTarget.name}
              </button>
            ) : (
              span.retryOf
            )}
          </Row>
        ) : null}
      </dl>

      {span.error ? (
        <div className='mt-4 rounded-card border border-error/40 bg-error/10 p-3.5' role='note'>
          <p className='flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.14em] text-error uppercase'>
            <span aria-hidden='true'>×</span> Error recorded
          </p>
          <p className='mt-1.5 text-sm leading-relaxed text-fg'>{span.error}</p>
        </div>
      ) : null}

      <div className='mt-5 space-y-4'>
        <Preview label='Input preview' value={span.inputPreview} />
        <Preview label='Output preview' value={span.outputPreview} />
      </div>

      {span.metadata ? (
        <div className='mt-5'>
          <p className='font-mono text-[10px] tracking-[0.14em] text-fg-tertiary uppercase'>Metadata</p>
          <dl className='mt-2 font-mono text-[12px] text-fg-secondary'>
            {Object.entries(span.metadata).map(([k, v]) => (
              <div key={k} className='flex gap-3 py-1'>
                <dt className='w-20 shrink-0 text-fg-tertiary'>{k}</dt>
                <dd className='break-words'>{String(v)}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}

      {related.length > 0 ? (
        <p className='mt-5 border-t border-border pt-4 font-mono text-[11px] leading-relaxed text-fg-tertiary'>
          {related.length} recorded event{related.length === 1 ? '' : 's'} on this span. See the event list below.
        </p>
      ) : null}
    </div>
  );
}
