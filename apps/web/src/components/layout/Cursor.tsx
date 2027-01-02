'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import { usePrefersReducedMotion } from '@/components/sections/home/Reveal';

// Custom lightbulb cursor for the header + hero + playground scopes
// (marked [data-cursor-scope]): a small glass bulb with a visible
// filament whose apex stays exactly on the pointer point. It follows
// with smooth interpolation and a slight velocity tilt, grows and
// illuminates over interactive targets, trails a fine tapered light
// trace, and acts as a moving light
// source for nearby hero background objects (per-object --glow) while
// also driving the background parallax depth layers. Fine pointers
// only; reduced motion and touch never mount it; the native cursor is
// hidden only inside scopes while it is active.
const subscribeNoop = () => () => undefined;

export function Cursor() {
  const reduceMotion = usePrefersReducedMotion();
  const finePointer = useSyncExternalStore(
    subscribeNoop,
    () => window.matchMedia('(hover: hover) and (pointer: fine)').matches,
    () => false,
  );
  const enabled = finePointer && !reduceMotion;

  const rootRef = useRef<HTMLDivElement>(null);
  const deformRef = useRef<SVGGElement>(null);
  const trailRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const root = rootRef.current;
    if (!root) return;
    const doc = document.documentElement;
    doc.classList.add('has-custom-cursor');

    const target = { x: 0, y: 0, has: false };
    const core = { x: 0, y: 0 };
    let prevX = 0;
    let prevY = 0;
    let frame = 0;
    let running = false;
    let inHero = false;
    let wasInHero = false;
    let glowTargets: HTMLElement[] = [];
    const points: { x: number; y: number; t: number; vx: number; vy: number }[] = [];
    let lastPath = '';

    const tick = () => {
      running = false;
      if (!target.has) return;
      const now = performance.now();
      core.x += (target.x - core.x) * 0.4;
      core.y += (target.y - core.y) * 0.4;
      const vx = core.x - prevX;
      const vy = core.y - prevY;
      prevX = core.x;
      prevY = core.y;
      const tilt = Math.max(-12, Math.min(12, vx * 0.35));
      root.style.transform = `translate3d(${core.x}px, ${core.y}px, 0) translate(-50%, -9.4%)`;
      if (deformRef.current) {
        deformRef.current.style.transform = `rotate(${tilt.toFixed(2)}deg)`;
      }

      // Tapered trail: sample the core path (bounded, ~380ms lifespan,
      // width from velocity, tapered by age and toward the head).
      const lastPoint = points[points.length - 1];
      if (!lastPoint || Math.hypot(core.x - lastPoint.x, core.y - lastPoint.y) > 3) {
        points.push({ x: core.x, y: core.y, t: now, vx, vy });
        if (points.length > 30) points.shift();
      }
      while (points.length && now - points[0].t > 380) points.shift();
      if (trailRef.current) {
        let d = '';
        if (points.length >= 2) {
          const n = points.length;
          const left: string[] = [];
          const right: string[] = [];
          for (let i = 0; i < n; i++) {
            const p = points[i];
            const ageFrac = Math.min(1, (now - p.t) / 380);
            const headFrac = i / (n - 1);
            const sp = Math.min(Math.hypot(p.vx, p.vy) * 0.1, 3.2);
            const w = sp * (1 - ageFrac * 0.9) * (0.3 + 0.7 * headFrac);
            const mag = Math.hypot(p.vx, p.vy) || 1;
            const px = (-p.vy / mag) * w;
            const py = (p.vx / mag) * w;
            left.push(`${(p.x + px).toFixed(1)} ${(p.y + py).toFixed(1)}`);
            right.push(`${(p.x - px).toFixed(1)} ${(p.y - py).toFixed(1)}`);
          }
          d = `M${left.join(' L')} L${right.reverse().join(' L')} Z`;
        }
        if (d !== lastPath) {
          trailRef.current.setAttribute('d', d);
          lastPath = d;
        }
      }

      // Hero background: parallax depth vars + per-object proximity glow.
      const heroBg = document.querySelector<HTMLElement>('[data-hero-bg]');
      if (heroBg) {
        if (inHero) {
          if (!glowTargets.length) {
            glowTargets = [...heroBg.querySelectorAll<HTMLElement>('[data-glow-target]')];
          }
          const hr = heroBg.getBoundingClientRect();
          if (hr.width > 0) {
            const nx = Math.max(-1, Math.min(1, ((target.x - hr.left) / hr.width - 0.5) * 2));
            const ny = Math.max(-1, Math.min(1, ((target.y - hr.top) / hr.height - 0.5) * 2));
            heroBg.style.setProperty('--hero-px', `${(nx * 14).toFixed(1)}px`);
            heroBg.style.setProperty('--hero-py', `${(ny * 10).toFixed(1)}px`);
          }
          for (const el of glowTargets) {
            const r = el.getBoundingClientRect();
            const dist = Math.hypot(
              core.x - (r.left + r.width / 2),
              core.y - (r.top + r.height / 2),
            );
            const value = Math.max(0, 1 - dist / 380);
            el.style.setProperty('--glow', value.toFixed(3));
          }
          // Scene state follows the (settled) pointer position, so it
          // engages even when targets populated after the last move.
          const overGlow = glowTargets.some((t) => {
            const r = t.getBoundingClientRect();
            return target.x >= r.left && target.x <= r.right && target.y >= r.top && target.y <= r.bottom;
          });
          if (root.dataset.state === 'default' && overGlow) root.dataset.state = 'scene';
          else if (root.dataset.state === 'scene' && !overGlow) root.dataset.state = 'default';
        } else if (wasInHero) {
          heroBg.style.setProperty('--hero-px', '0px');
          heroBg.style.setProperty('--hero-py', '0px');
          for (const el of glowTargets) el.style.setProperty('--glow', '0');
        }
      }
      wasInHero = inHero;

      const settled =
        Math.hypot(target.x - core.x, target.y - core.y) < 0.2 && Math.abs(vx) < 0.15;
      if (!settled) {
        running = true;
        frame = requestAnimationFrame(tick);
      }
    };
    const kick = () => {
      if (!running) {
        running = true;
        frame = requestAnimationFrame(tick);
      }
    };

    const onMove = (event: PointerEvent) => {
      if (!target.has) {
        core.x = event.clientX;
        core.y = event.clientY;
        prevX = core.x;
        prevY = core.y;
      }
      target.x = event.clientX;
      target.y = event.clientY;
      target.has = true;
      const el = event.target instanceof Element ? event.target : null;
      const scope = el?.closest('[data-cursor-scope]');
      if (root.dataset.active !== (scope ? 'true' : 'false')) {
        root.dataset.active = scope ? 'true' : 'false';
      }
      inHero = !!el?.closest('#hero');
      const explicit = el?.closest('[data-cursor]')?.getAttribute('data-cursor');
      const interactive = el?.closest('a, button, [role="button"], input, select, textarea');
      let nextState = explicit ?? (scope && interactive ? 'link' : 'default');
      if (nextState === 'default' && inHero) {
        // Scene state when the pointer is over a glow-reactive object.
        const overGlow = glowTargets.some((t) => {
          const r = t.getBoundingClientRect();
          return (
            event.clientX >= r.left && event.clientX <= r.right &&
            event.clientY >= r.top && event.clientY <= r.bottom
          );
        });
        if (overGlow) nextState = 'scene';
      }
      if (root.dataset.state !== nextState) root.dataset.state = nextState;
      kick();
    };
    const onDown = () => {
      root.dataset.pressed = 'true';
    };
    const onUp = () => {
      root.dataset.pressed = 'false';
    };
    const onLeaveWindow = () => {
      root.dataset.active = 'false';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeaveWindow);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeaveWindow);
      cancelAnimationFrame(frame);
      running = false;
      doc.classList.remove('has-custom-cursor');
      const heroBg = document.querySelector<HTMLElement>('[data-hero-bg]');
      heroBg?.style.removeProperty('--hero-px');
      heroBg?.style.removeProperty('--hero-py');
      glowTargets.forEach((el) => el.style.removeProperty('--glow'));
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <svg className='cursor-trail' aria-hidden='true' focusable='false'>
        <path
          ref={trailRef}
          fill='color-mix(in srgb, var(--accent) 24%, transparent)'
          stroke='none'
          d=''
        />
      </svg>
    <div
      ref={rootRef}
      data-testid='bulb-cursor'
      data-state='default'
      data-active='false'
      data-pressed='false'
      className='cursor-root'
      aria-hidden='true'
    >
      <svg width='18' height='18' viewBox='0 0 64 64' fill='none' focusable='false'>
        <g ref={deformRef} className='cursor-deform'>
          <g className='cursor-press'>
            <circle className='cursor-halo' cx='32' cy='26' r='21' fill='var(--accent)' />
            <path
              d='M32,6 C20,6 12,15 12,26 C12,34 17,38 21,42 L23,46 H41 L43,42 C47,38 52,34 52,26 C52,15 44,6 32,6 Z'
              fill='color-mix(in srgb, var(--accent) 10%, transparent)'
              stroke='currentColor'
              strokeWidth='2.4'
              strokeLinejoin='round'
            />
            <g className='cursor-filament'>
              <path
                d='M27,46 V34 M37,46 V34'
                stroke='currentColor'
                strokeWidth='1.3'
                strokeLinecap='round'
              />
              <path
                d='M23,34 L28,26 L32,32 L36,26 L41,34'
                stroke='var(--accent-strong)'
                strokeWidth='2.4'
                fill='none'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </g>
            <g fill='currentColor' opacity='0.85'>
              <rect x='22' y='46' width='20' height='3.4' rx='1.7' />
              <rect x='24.5' y='50.5' width='15' height='3' rx='1.5' />
              <rect x='27' y='54.5' width='10' height='3' rx='1.5' />
            </g>
          </g>
        </g>
      </svg>
    </div>
    </>
  );
}
