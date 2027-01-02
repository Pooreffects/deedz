'use client';

interface PlaybackControlsProps {
  isPlaying: boolean;
  currentOffset: number;
  endOffset: number;
  eventIndex: number;
  eventCount: number;
  onPlayPause: () => void;
  onStepBack: () => void;
  onStepForward: () => void;
  onReset: () => void;
}

const btn =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border-strong px-4 font-mono text-[11px] font-bold tracking-[0.14em] text-fg uppercase transition duration-200 hover:border-accent hover:text-accent active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border-strong disabled:hover:text-fg disabled:active:scale-100';

export function PlaybackControls({
  isPlaying,
  currentOffset,
  endOffset,
  eventIndex,
  eventCount,
  onPlayPause,
  onStepBack,
  onStepForward,
  onReset,
}: PlaybackControlsProps) {
  const atStart = currentOffset <= 0;
  const atEnd = currentOffset >= endOffset;
  return (
    <div className='flex flex-wrap items-center gap-x-5 gap-y-4'>
      <div className='flex flex-wrap items-center gap-2'>
        <button type='button' onClick={onReset} disabled={atStart} className={btn} aria-label='Reset playback to start'>
          <span aria-hidden='true'>⏮</span> Reset
        </button>
        <button type='button' onClick={onStepBack} disabled={atStart} className={btn} aria-label='Step back to previous event'>
          <span aria-hidden='true'>‹</span> Back
        </button>
        <button
          type='button'
          data-cursor='cta'
          onClick={onPlayPause}
          disabled={atEnd && !isPlaying}
          className='inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent px-6 font-mono text-[11px] font-bold tracking-[0.14em] text-accent-fg uppercase transition duration-200 hover:bg-fg active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100'
          aria-label={isPlaying ? 'Pause playback' : 'Play recorded trace'}
          aria-pressed={isPlaying}
        >
          <span aria-hidden='true'>{isPlaying ? '❚❚' : '▶'}</span> {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button type='button' onClick={onStepForward} disabled={atEnd} className={btn} aria-label='Step forward to next event'>
          Fwd <span aria-hidden='true'>›</span>
        </button>
      </div>
      <p className='font-mono text-[12px] text-fg-secondary' aria-live='off'>
        <span className='text-fg-tertiary'>t =</span>{' '}
        <span className='font-bold text-fg'>{currentOffset.toFixed(1)}</span> / {endOffset} ticks
        <span className='mx-2 text-fg-tertiary' aria-hidden='true'>·</span>
        event {Math.min(eventIndex + 1, eventCount)} of {eventCount}
        {isPlaying ? <span className='ml-2 text-accent' aria-hidden='true'>● playing</span> : null}
      </p>
    </div>
  );
}
