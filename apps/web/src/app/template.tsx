'use client';

import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/components/sections/home/Reveal';
import { useEffect, useState, type ReactNode } from 'react';

const EASE = [0.16, 1, 0.3, 1] as const;

// Module-level navigation memory (survives soft navigations, resets on
// reload): the first mount is the initial page load and must bypass the
// transition entirely — content paints immediately, never preloader-style.
let bootComplete = false;

// Branded horizontal wordmark split/reveal for internal route changes.
// Oversized Inter text only (`DEEDZ`, no separate logo/graphic mark):
// App Router swaps the outgoing page instantly on navigation, so the
// reliable pattern is reveal-only: this template remounts per navigation
// with left/right panels already closed over the incoming page, the
// wordmark resolves in the centre, DEED/Z separate horizontally, and the
// panels part outward to reveal it (~600ms desktop, ~480ms mobile). The
// same horizontal motion serves forward and backward navigation — no
// vertical wipe that could read as scroll-to-top. Rapid navigation
// remounts the template — latest wins, nothing queues, and the overlay is
// pointer-events-none and unmounts on completion, so a transition can
// never leave the page covered or locked. Reduced motion renders
// children only.
export default function Template({ children }: { children: ReactNode }) {
  const reduceMotion = usePrefersReducedMotion();
  const [isFirstMount] = useState(() => !bootComplete);
  const [done, setDone] = useState(false);
  const [compact] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768,
  );
  const scale = compact ? 0.8 : 1;
  // Half-split travel scales with the oversized wordmark size.
  const split = compact ? 40 : 64;

  useEffect(() => {
    bootComplete = true;
  }, []);

  useEffect(() => {
    if (isFirstMount || reduceMotion) return;
    const t = window.setTimeout(() => setDone(true), 640 * scale);
    return () => window.clearTimeout(t);
  }, [isFirstMount, reduceMotion, scale]);

  if (isFirstMount || reduceMotion) return <>{children}</>;

  return (
    <>
      {children}
      {!done && (
        <div
          aria-hidden='true'
          data-testid='route-transition'
          className='pointer-events-none fixed inset-0 z-[100] overflow-hidden'
        >
          <motion.div
            className='absolute inset-y-0 left-0 w-1/2 bg-bg'
            initial={{ x: 0 }}
            animate={{ x: '-100%' }}
            transition={{ duration: 0.38 * scale, delay: 0.22 * scale, ease: EASE }}
          />
          <motion.div
            className='absolute inset-y-0 right-0 w-1/2 bg-bg'
            initial={{ x: 0 }}
            animate={{ x: '100%' }}
            transition={{ duration: 0.38 * scale, delay: 0.22 * scale, ease: EASE }}
          />
          <div className='absolute inset-0 flex items-center justify-center'>
            <div
              data-testid='route-wordmark'
              className='flex items-baseline font-sans font-bold tracking-[-0.03em] text-fg text-[clamp(4.75rem,24vw,17rem)] leading-none'
            >
              <motion.span
                initial={{ x: 0, opacity: 1 }}
                animate={{ x: -split, opacity: 0 }}
                transition={{ duration: 0.34 * scale, delay: 0.1 * scale, ease: EASE }}
              >
                DEED
              </motion.span>
              <motion.span
                initial={{ x: 0, opacity: 1 }}
                animate={{ x: split, opacity: 0 }}
                transition={{ duration: 0.34 * scale, delay: 0.1 * scale, ease: EASE }}
                className='text-accent'
              >
                Z
              </motion.span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
