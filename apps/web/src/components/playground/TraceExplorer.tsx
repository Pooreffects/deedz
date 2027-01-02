'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { TRACE_FIXTURES } from '@/content/traces';
import { usePrefersReducedMotion } from '@/components/sections/home/Reveal';
import { Timeline, type Selection } from './Timeline';
import { Inspector } from './Inspector';
import { PlaybackControls } from './PlaybackControls';
import { EventList } from './EventList';

const MS_PER_TICK = 800;

export function TraceExplorer() {
  const reduceMotion = usePrefersReducedMotion();
  const [runId, setRunId] = useState(TRACE_FIXTURES[0].id);
  const run = useMemo(() => TRACE_FIXTURES.find((f) => f.id === runId) ?? TRACE_FIXTURES[0], [runId]);

  const [selection, setSelection] = useState<Selection>({ kind: 'span', id: 's1' });
  const [currentOffset, setCurrentOffset] = useState(run.startOffset);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number | null>(null);

  const timestamps = useMemo(
    () => [...new Set(run.events.map((e) => e.timestamp))].sort((a, b) => a - b),
    [run],
  );
  const eventIndex = useMemo(() => {
    let idx = 0;
    run.events.forEach((e, i) => {
      if (e.timestamp <= currentOffset + 1e-9) idx = i;
    });
    return idx;
  }, [run, currentOffset]);

  const followPlayhead = useCallback(
    (offset: number) => {
      let candidate: string | null = null;
      for (const e of run.events) {
        if (e.timestamp <= offset + 1e-9) candidate = e.id;
      }
      if (candidate) setSelection({ kind: 'event', id: candidate });
    },
    [run],
  );

  const stopPlayback = useCallback(() => {
    setIsPlaying(false);
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    lastTsRef.current = null;
  }, []);

  // Smooth playback advances the playhead; selection follows it. Under
  // reduced motion, Play steps event-by-event instead (SPEC §8 / DESIGN §8.5).
  useEffect(() => {
    if (!isPlaying) return;
    const tick = (ts: number) => {
      if (lastTsRef.current === null) lastTsRef.current = ts;
      const dt = ts - lastTsRef.current;
      lastTsRef.current = ts;
      setCurrentOffset((prev) => {
        const next = prev + dt / MS_PER_TICK;
        if (next >= run.endOffset) {
          stopPlayback();
          followPlayhead(run.endOffset);
          return run.endOffset;
        }
        followPlayhead(next);
        return next;
      });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      lastTsRef.current = null;
    };
  }, [isPlaying, run, followPlayhead, stopPlayback]);

  useEffect(() => () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
  }, []);

  const stepForward = useCallback(() => {
    stopPlayback();
    setHasInteracted(true);
    const next = timestamps.find((t) => t > currentOffset + 1e-9) ?? run.endOffset;
    setCurrentOffset(next);
    followPlayhead(next);
  }, [currentOffset, followPlayhead, run.endOffset, stopPlayback, timestamps]);

  const stepBack = useCallback(() => {
    stopPlayback();
    setHasInteracted(true);
    const prev = [...timestamps].reverse().find((t) => t < currentOffset - 1e-9) ?? run.startOffset;
    setCurrentOffset(prev);
    if (prev <= run.startOffset) {
      setSelection({ kind: 'span', id: run.spans[0].id });
    } else {
      followPlayhead(prev);
    }
  }, [currentOffset, followPlayhead, run, stopPlayback, timestamps]);

  const handlePlayPause = useCallback(() => {
    if (reduceMotion) {
      stepForward();
      return;
    }
    if (isPlaying) {
      stopPlayback();
      return;
    }
    setHasInteracted(true);
    if (currentOffset >= run.endOffset) {
      setCurrentOffset(run.startOffset);
      setSelection({ kind: 'span', id: run.spans[0].id });
    }
    setIsPlaying(true);
  }, [currentOffset, isPlaying, reduceMotion, run, stepForward, stopPlayback]);

  const handleReset = useCallback(() => {
    stopPlayback();
    setHasInteracted(false);
    setCurrentOffset(run.startOffset);
    setSelection({ kind: 'span', id: run.spans[0].id });
  }, [run, stopPlayback]);

  const selectSpan = useCallback(
    (id: string) => {
      stopPlayback();
      setSelection({ kind: 'span', id });
    },
    [stopPlayback],
  );
  const selectEvent = useCallback(
    (id: string) => {
      stopPlayback();
      setSelection({ kind: 'event', id });
    },
    [stopPlayback],
  );

  const selectFixture = (id: string) => {
    stopPlayback();
    const nextRun = TRACE_FIXTURES.find((f) => f.id === id) ?? TRACE_FIXTURES[0];
    setRunId(nextRun.id);
    setHasInteracted(false);
    setCurrentOffset(nextRun.startOffset);
    setSelection({ kind: 'span', id: nextRun.spans[0].id });
  };

  return (
    <section aria-label='Agent Trace Explorer workbench'>
      {/* Fixture selection */}
      <div>
        <h2 className='font-mono text-[11px] tracking-[0.18em] text-fg-tertiary uppercase'>
          Recorded fixtures
        </h2>
        <div className='mt-3 flex flex-wrap gap-2.5' role='group' aria-label='Choose a recorded trace fixture'>
          {TRACE_FIXTURES.map((fixture) => {
            const active = fixture.id === runId;
            return (
              <button
                key={fixture.id}
                type='button'
                onClick={() => selectFixture(fixture.id)}
                aria-pressed={active}
                className={`inline-flex min-h-12 items-center gap-3 rounded-full border px-5 text-sm font-medium transition duration-200 active:scale-[0.97] ${
                  active
                    ? 'border-accent bg-accent/10 text-fg'
                    : 'border-border-strong text-fg-secondary hover:border-fg hover:text-fg'
                }`}
              >
                {fixture.name}
                <span className='rounded-full border border-border-strong px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.12em] text-fg-tertiary uppercase'>
                  {fixture.provenance}
                </span>
              </button>
            );
          })}
        </div>
        <p className='mt-3 max-w-2xl text-sm leading-relaxed text-fg-tertiary'>
          Both fixtures are <span className='text-fg-secondary'>illustrative recordings</span>:
          deterministic replays of stored events. Nothing executes, streams, or leaves this page.
        </p>
      </div>

      {/* Workbench */}
      <div className='mt-6 rounded-panel border border-border bg-surface p-4 md:p-6'>
        <div className='flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-4'>
          <h3 className='text-base font-semibold text-fg'>{run.name}</h3>
          <p className='font-mono text-[11px] tracking-[0.12em] text-fg-tertiary uppercase'>
            {run.spans.length} spans · {run.events.length} events · t{run.startOffset}–{run.endOffset}
          </p>
        </div>

        <div className='border-b border-border py-4'>
          <PlaybackControls
            isPlaying={isPlaying}
            currentOffset={currentOffset}
            endOffset={run.endOffset}
            eventIndex={eventIndex}
            eventCount={run.events.length}
            onPlayPause={handlePlayPause}
            onStepBack={stepBack}
            onStepForward={stepForward}
            onReset={handleReset}
          />
          {reduceMotion ? (
            <p className='mt-2 font-mono text-[11px] text-fg-tertiary'>
              Reduced motion is on. Play steps event by event instead of animating.
            </p>
          ) : null}
        </div>

        <div className='mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12'>
          <div className='min-w-0 lg:col-span-8'>
            <div className='rounded-card border border-border bg-bg px-1 py-2'>
              <Timeline
                run={run}
                currentOffset={currentOffset}
                dimFuture={hasInteracted}
                selection={selection}
                onSelectSpan={selectSpan}
                onSelectEvent={selectEvent}
              />
            </div>
            <p className='mt-3 font-mono text-[11px] leading-relaxed text-fg-tertiary'>
              Bars are spans, markers are events. Failure is hatched with ×, a retry is
              dashed with ↻. Status is never conveyed by colour alone. Select any bar or
              marker, or use the list below.
            </p>
          </div>

          <aside aria-label='Event inspector' className='min-w-0 lg:col-span-4'>
            <div className='rounded-card border border-border bg-bg p-5'>
              <h3 className='mb-4 font-mono text-[11px] tracking-[0.18em] text-fg-tertiary uppercase'>Inspector</h3>
              {selection ? (
                <Inspector run={run} selection={selection} onSelectSpan={selectSpan} />
              ) : (
                <p className='text-sm text-fg-secondary'>Select a span or event to inspect it.</p>
              )}
            </div>
          </aside>
        </div>

        <div className='mt-8 border-t border-border pt-6'>
          <EventList run={run} selection={selection} onSelectSpan={selectSpan} onSelectEvent={selectEvent} />
        </div>
      </div>
    </section>
  );
}
