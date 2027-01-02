'use client';

// Atmospheric hero background (typography-led hero): layered ambient
// washes, a perspective grid plane, static grain, and a small set of
// floating technical objects at three parallax depths. Object motion
// is CSS-only (transform/opacity); the bulb cursor sets --hero-px/py
// (parallax) and per-object --glow (proximity light) on this root.
// Animations pause whenever the hero is off-screen or the document is
// hidden (IntersectionObserver + visibilitychange, no React state).
// Decorative: aria-hidden, pointer-events-none, content above it.
import { useEffect, useRef } from 'react';

export function HeroBackground() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let intersecting = true;
    const apply = () => {
      root.dataset.paused = String(!intersecting || document.hidden);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        intersecting = entries.some((e) => e.isIntersecting);
        apply();
      },
      { threshold: 0.02 },
    );
    observer.observe(root);
    document.addEventListener('visibilitychange', apply);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', apply);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      data-testid='hero-background'
      data-hero-bg=''
      aria-hidden='true'
      className='pointer-events-none absolute inset-0 overflow-hidden'
    >
      <div className='hero-wash-a absolute inset-0' />
      <div className='hero-wash-b absolute inset-0' />
      <div
        className='hero-plane absolute -right-[12%] -bottom-[22%] h-[58%] w-[64%]'
        style={{ transform: 'rotate(-8deg)' }}
      />
      <div className='hero-grain absolute inset-0' />

      {/* Back depth: faint, slow */}
      <div className='float-layer-back float-layer'>
        <div className='float-spin-slow absolute top-[10%] right-[8%] h-52 w-52 rounded-full border border-dashed border-accent/30' />

      </div>

      {/* Mid depth */}
      <div className='float-layer-mid float-layer'>
        <div
          data-glow-target=''
          className='float-obj float-b'
          style={{ left: '44%', bottom: '9%' }}
        >
          <div className='relative -rotate-6 rounded-lg border border-border bg-[color-mix(in_srgb,var(--surface)_55%,transparent)] p-3'>
            <div className='obj-glow' />
            <div className='relative space-y-2'>
              <div className='h-1.5 w-16 rounded-full bg-accent/60' />
              <div className='h-1.5 w-20 rounded-full bg-accent/35' />
              <div className='h-1.5 w-12 rounded-full bg-accent/35' />
              <svg width='16' height='16' viewBox='0 0 16 16' fill='none' aria-hidden='true'>
                <path
                  d='M2.5 8.5 L6 12 L13.5 4.5'
                  stroke='var(--accent-strong)'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </div>
          </div>
        </div>

      </div>

      {/* Front depth: nearest, sharper */}
      <div className='float-layer float-layer-front'>
        <div
          data-glow-target=''
          className='float-obj float-b'
          style={{ right: '24%', bottom: '13%' }}
        >
          <div className='obj-glow' />
          <svg width='64' height='64' viewBox='0 0 64 64' fill='none' aria-hidden='true' className='relative'>
            <path d='M32,6 L56,20 L32,34 L8,20 Z' fill='color-mix(in srgb, var(--accent) 16%, transparent)' stroke='color-mix(in srgb, var(--fg) 55%, transparent)' strokeWidth='1.6' strokeLinejoin='round' />
            <path d='M8,20 L32,34 V58 L8,44 Z' fill='color-mix(in srgb, var(--fg) 7%, transparent)' stroke='color-mix(in srgb, var(--fg) 55%, transparent)' strokeWidth='1.6' strokeLinejoin='round' />
            <path d='M56,20 L32,34 V58 L56,44 Z' fill='color-mix(in srgb, var(--accent) 8%, transparent)' stroke='color-mix(in srgb, var(--fg) 55%, transparent)' strokeWidth='1.6' strokeLinejoin='round' />
          </svg>
        </div>

      </div>
    </div>
  );
}
