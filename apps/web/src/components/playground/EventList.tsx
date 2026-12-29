'use client';

import { useMemo } from 'react';
import { SPAN_STATE_LABEL, spanState, type TraceRun } from '@/types/trace';
import type { Selection } from './Timeline';

interface EventListProps {
  run: TraceRun;
  selection: Selection;
  onSelectSpan: (id: string) => void;
  onSelectEvent: (id: string) => void;
}

type Entry =
  | { sortT: number; order: number; kind: 'span'; id: string; time: number; lane: string; title: string; detail: string }
  | { sortT: number; order: number; kind: 'event'; id: string; time: number; lane: string; title: string; detail: string };

export function EventList({ run, selection, onSelectSpan, onSelectEvent }: EventListProps) {
  const spansById = useMemo(() => new Map(run.spans.map((s) => [s.id, s])), [run.spans]);

  const entries = useMemo<Entry[]>(() => {
    const list: Entry[] = [];
    run.spans.forEach((span, i) => {
      const st = spanState(span);
      list.push({
        sortT: span.startOffset, order: i * 2, kind: 'span', id: span.id, time: span.startOffset,
        lane: span.lane, title: span.name,
        detail: `${span.operation} · t${span.startOffset}–${span.endOffset} · ${SPAN_STATE_LABEL[st]}`,
      });
    });
    run.events.forEach((event, i) => {
      const span = spansById.get(event.spanId);
      list.push({
        sortT: event.timestamp, order: i * 2 + 1, kind: 'event', id: event.id, time: event.timestamp,
        lane: span?.lane ?? 'unknown', title: `${event.kind} event`,
        detail: event.message ?? `on ${span?.name ?? event.spanId}`,
      });
    });
    return list.sort((a, b) => a.sortT - b.sortT || a.order - b.order);
  }, [run, spansById]);

  return (
    <div>
      <h3 className='font-mono text-[11px] tracking-[0.18em] text-fg-tertiary uppercase'>
        Event list: text alternative
      </h3>
      <ul className='mt-4 grid grid-cols-1 gap-1.5 md:grid-cols-2'>
        {entries.map((entry) => {
          const selected = selection?.kind === entry.kind && selection.id === entry.id;
          return (
            <li key={`${entry.kind}-${entry.id}`}>
              <button
                type='button'
                onClick={() => (entry.kind === 'span' ? onSelectSpan(entry.id) : onSelectEvent(entry.id))}
                aria-current={selected ? 'true' : undefined}
                className={`flex w-full min-h-11 items-center gap-3 rounded-card border px-3.5 py-2.5 text-left transition-colors ${
                  selected
                    ? 'border-accent bg-accent/10'
                    : 'border-border bg-surface hover:border-border-strong'
                }`}
              >
                <span className='w-10 shrink-0 font-mono text-[12px] font-bold text-fg-secondary'>t{entry.time}</span>
                <span
                  className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.12em] uppercase ${
                    entry.kind === 'span' ? 'border-accent/40 text-accent' : 'border-border-strong text-fg-tertiary'
                  }`}
                >
                  {entry.kind}
                </span>
                <span className='min-w-0'>
                  <span className='block truncate text-sm font-medium text-fg'>{entry.title}</span>
                  <span className='block truncate font-mono text-[11px] text-fg-tertiary'>{entry.detail}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
