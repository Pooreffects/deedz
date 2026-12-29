'use client';

import { useMemo, useState } from 'react';
import { scaleLinear } from 'd3-scale';
import { SPAN_STATE_LABEL, spanState, type SpanLane, type TraceEvent, type TraceRun, type TraceSpan } from '@/types/trace';

const PLOT_W = 640;
const PAD_X = 10;
const AXIS_H = 30;
const LANE_H = 52;
const BAR_H = 18;
const LANES: { id: SpanLane; label: string }[] = [
  { id: 'agent', label: 'Agent' },
  { id: 'model', label: 'Model' },
  { id: 'tool', label: 'Tool' },
];

const STATE_GLYPH = { success: '✓', failure: '×', retry: '↻' } as const;

export type Selection = { kind: 'span' | 'event'; id: string } | null;

interface TimelineProps {
  run: TraceRun;
  currentOffset: number;
  dimFuture: boolean;
  selection: Selection;
  onSelectSpan: (id: string) => void;
  onSelectEvent: (id: string) => void;
}

export function Timeline({ run, currentOffset, dimFuture, selection, onSelectSpan, onSelectEvent }: TimelineProps) {
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [focusId, setFocusId] = useState<string | null>(null);

  const x = useMemo(
    () =>
      scaleLinear()
        .domain([run.startOffset, run.endOffset])
        .range([PAD_X, PLOT_W - PAD_X]),
    [run.startOffset, run.endOffset],
  );

  const spansById = useMemo(() => new Map(run.spans.map((s) => [s.id, s])), [run.spans]);
  const laneIndex = (lane: SpanLane) => LANES.findIndex((l) => l.id === lane);
  const barY = (span: TraceSpan) => AXIS_H + laneIndex(span.lane) * LANE_H + (LANE_H - BAR_H) / 2;
  const barCX = (span: TraceSpan) => barY(span) + BAR_H / 2;

  const ticks = useMemo(() => {
    const out: number[] = [];
    for (let t = Math.ceil(run.startOffset); t <= run.endOffset; t++) out.push(t);
    return out;
  }, [run.startOffset, run.endOffset]);

  const height = AXIS_H + LANES.length * LANE_H;
  const playX = x(currentOffset);

  const spanFill = (span: TraceSpan) => {
    const st = spanState(span);
    if (st === 'failure') return 'var(--error)';
    // Success (including a successful retry) stays semantic green; the retry
    // is distinguished by its Mineral Blue dashed stroke + ↻ label, not colour.
    return 'color-mix(in srgb, var(--success) 72%, var(--fg))';
  };

  const selectOnKey = (fn: () => void) => (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fn();
    }
  };

  const marker = (event: TraceEvent) => {
    const span = spansById.get(event.spanId);
    if (!span) return null;
    const cx = x(event.timestamp);
    const cy = barCX(span);
    const selected = selection?.kind === 'event' && selection.id === event.id;
    const common = {
      tabIndex: 0,
      role: 'button' as const,
      'aria-label': `Event ${event.kind} at tick ${event.timestamp} on ${span.name}: ${event.message ?? ''}`,
      className: 'cursor-pointer focus:outline-none',
      onClick: () => onSelectEvent(event.id),
      onKeyDown: selectOnKey(() => onSelectEvent(event.id)),
      onMouseEnter: () => setHoverId(event.id),
      onMouseLeave: () => setHoverId(null),
      onFocus: () => { setFocusId(event.id); onSelectEvent(event.id); },
      onBlur: () => setFocusId(null),
    };
    const ring = selected || focusId === event.id ? (
      <circle cx={cx} cy={cy} r={10} fill="none" stroke="var(--accent)" strokeWidth="1.5" />
    ) : null;
    const title = <title>{`${event.kind} · t=${event.timestamp} · ${span.name}`}</title>;
    if (event.kind === 'error') {
      return (
        <g key={event.id} {...common}>
          {title}
          {ring}
          <path d={`M ${cx - 4} ${cy - 4} L ${cx + 4} ${cy + 4} M ${cx + 4} ${cy - 4} L ${cx - 4} ${cy + 4}`} stroke="var(--error)" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );
    }
    if (event.kind === 'start') {
      return (
        <g key={event.id} {...common}>
          {title}
          {ring}
          <path d={`M ${cx - 4} ${cy - 5} L ${cx + 5} ${cy} L ${cx - 4} ${cy + 5} Z`} fill="var(--fg)" />
        </g>
      );
    }
    if (event.kind === 'end') {
      return (
        <g key={event.id} {...common}>
          {title}
          {ring}
          <rect x={cx - 3.5} y={cy - 3.5} width="7" height="7" fill="var(--fg)" />
        </g>
      );
    }
    return (
      <g key={event.id} {...common}>
        {title}
        {ring}
        <circle cx={cx} cy={cy} r="4" fill="none" stroke="var(--fg)" strokeWidth="1.8" />
      </g>
    );
  };

  return (
    <div className='flex'>
      {/* Sticky lane labels stay visible while the plot scrolls horizontally */}
      <div className='sticky left-0 z-10 w-[92px] shrink-0 border-r border-border bg-bg max-lg:w-[76px]' aria-hidden='true'>
        <div style={{ height: AXIS_H }} className='flex items-end pb-2 pl-3 font-mono text-[9px] tracking-[0.18em] text-fg-tertiary uppercase'>
          Lane
        </div>
        {LANES.map((lane) => (
          <div
            key={lane.id}
            style={{ height: LANE_H }}
            className='flex items-center gap-2 pl-3 font-mono text-[10px] tracking-[0.16em] text-fg-secondary uppercase'
          >
            <span className='inline-block h-1.5 w-1.5 rotate-45 bg-accent' />
            {lane.label}
          </div>
        ))}
      </div>

      <div className='min-w-0 flex-1 overflow-x-auto'>
        <svg
          viewBox={`0 0 ${PLOT_W} ${height}`}
          className='block h-auto w-full min-w-[640px]'
          role='group'
          aria-label={`Trace timeline for ${run.name}. Use the event list below for a text alternative.`}
        >
          {/* lane bands + grid */}
          {LANES.map((lane, i) => (
            <rect key={lane.id} x="0" y={AXIS_H + i * LANE_H} width={PLOT_W} height={LANE_H} fill={i % 2 ? 'var(--surface)' : 'transparent'} opacity={i % 2 ? 0.55 : 1} />
          ))}
          {ticks.map((t) => (
            <g key={t}>
              <line x1={x(t)} y1={AXIS_H} x2={x(t)} y2={height} stroke="var(--border)" strokeWidth="1" />
              <text x={x(t)} y={AXIS_H - 10} textAnchor="middle" fontSize="10" fill="var(--fg-tertiary)" style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace' }}>
                {t}
              </text>
            </g>
          ))}
          <line x1="0" y1={AXIS_H} x2={PLOT_W} y2={AXIS_H} stroke="var(--border-strong)" strokeWidth="1" />
          <text x={PAD_X} y={AXIS_H - 20} fontSize="9" fill="var(--fg-tertiary)" style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace', letterSpacing: '0.16em' }}>
            ELAPSED TICKS
          </text>

          {/* parent-child connectors */}
          {run.spans.map((span) => {
            if (!span.parentId) return null;
            const parent = spansById.get(span.parentId);
            if (!parent) return null;
            const x1 = x(parent.endOffset);
            const y1 = barCX(parent);
            const x2 = x(span.startOffset);
            const y2 = barCX(span);
            const midX = Math.max(0, Math.min(x1, x2) - 10);
            return (
              <path key={`link-${span.id}`} d={`M ${x1} ${y1} H ${midX} V ${y2} H ${x2}`} fill="none" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="3 3" opacity="0.8" />
            );
          })}

          {/* retry connector (failed span → its retry) */}
          {run.spans.map((span) => {
            if (!span.retryOf) return null;
            const failed = spansById.get(span.retryOf);
            if (!failed) return null;
            const x1 = x(failed.startOffset) + 6;
            const x2 = x(span.endOffset) - 6;
            const yTop = barY(span) + BAR_H;
            const midX = (x1 + x2) / 2;
            return (
              <path key={`retry-${span.id}`} d={`M ${x1} ${yTop} Q ${midX} ${yTop + 26} ${x2} ${yTop}`} fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3" />
            );
          })}

          {/* span bars */}
          {run.spans.map((span) => {
            const st = spanState(span);
            const bx = x(span.startOffset);
            const bw = Math.max(6, x(span.endOffset) - bx);
            const by = barY(span);
            const selected = selection?.kind === 'span' && selection.id === span.id;
            const dimmed = dimFuture && span.startOffset > currentOffset;
            const label = `${STATE_GLYPH[st]} ${span.name}`;
            return (
              <g
                key={span.id}
                tabIndex={0}
                role="button"
                aria-label={`Span ${span.name}, ${SPAN_STATE_LABEL[st]}, ticks ${span.startOffset} to ${span.endOffset}`}
                className='cursor-pointer focus:outline-none'
                opacity={dimmed ? 0.38 : 1}
                onClick={() => onSelectSpan(span.id)}
                onKeyDown={selectOnKey(() => onSelectSpan(span.id))}
                onMouseEnter={() => setHoverId(span.id)}
                onMouseLeave={() => setHoverId(null)}
                onFocus={() => { setFocusId(span.id); onSelectSpan(span.id); }}
                onBlur={() => setFocusId(null)}
              >
                <title>{`${span.name} · ${span.operation} · ${SPAN_STATE_LABEL[st]}`}</title>
                {(selected || focusId === span.id || hoverId === span.id) && (
                  <rect x={bx - 3} y={by - 3} width={bw + 6} height={BAR_H + 6} rx="6" fill="none" stroke="var(--accent)" strokeWidth={selected || focusId === span.id ? 2 : 1.2} strokeDasharray={focusId === span.id && !selected ? '4 3' : undefined} />
                )}
                <rect x={bx} y={by} width={bw} height={BAR_H} rx="3" fill={spanFill(span)} stroke={st === 'retry' ? 'var(--accent)' : 'none'} strokeWidth={st === 'retry' ? 1.5 : 0} strokeDasharray={st === 'retry' ? '5 3' : undefined} />
                {st === 'failure' && (
                  <path d={`M ${bx + bw / 2 - 4} ${by + 5} L ${bx + bw / 2 + 4} ${by + BAR_H - 5} M ${bx + bw / 2 + 4} ${by + 5} L ${bx + bw / 2 - 4} ${by + BAR_H - 5}`} stroke="var(--bg)" strokeWidth="1.8" strokeLinecap="round" />
                )}
                {bw >= 104 ? (
                  <text x={bx + 8} y={by + BAR_H / 2 + 4} fontSize="11" fontWeight="600" fill="var(--bg)" style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
                    {label}
                  </text>
                ) : (
                  <text x={bx} y={by - 6} fontSize="11" fill="var(--fg-secondary)" style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
                    {label}
                  </text>
                )}
              </g>
            );
          })}

          {/* event markers */}
          {run.events.map(marker)}

          {/* playhead */}
          <g aria-hidden='true'>
            <line x1={playX} y1={AXIS_H - 4} x2={playX} y2={height} stroke="var(--accent)" strokeWidth="1.5" />
            <path d={`M ${playX - 5} ${AXIS_H - 4} H ${playX + 5} L ${playX} ${AXIS_H + 3} Z`} fill="var(--accent)" />
          </g>
        </svg>
      </div>
    </div>
  );
}
