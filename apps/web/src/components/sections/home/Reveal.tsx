'use client';

import { motion } from 'framer-motion';
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type Ref,
} from 'react';

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia('(prefers-reduced-motion: reduce)');
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

// Server snapshot is false, so hydration matches SSR; the client snapshot
// then takes over without a hydration mismatch for reduced-motion visitors.
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false,
  );
}

export type RevealVariant = 'default' | 'eyebrow' | 'heading' | 'support' | 'accent' | 'visual';

// Editorial typography motion language (one shared system, four routes):
// eyebrow — short directional settle that establishes the section;
// heading — grouped upward reveal (12–18px, natural ease-out);
// support — gentler settle staggered after the heading;
// accent — Caveat phrases get a distinct, slightly delayed reveal;
// visual — figures/diagrams/panels rise with a whisper of scale;
// default — existing block/card reveals, tightened to the same timing.
// Content renders visible until this component has mounted (`armed`):
// SSR, pre-hydration and no-JS all show the complete text; only then is
// an off-screen element hidden pending its once-only intersection.
const VARIANTS: Record<
  RevealVariant,
  {
    hidden: { opacity: number; x: number; y: number; rotate: number; scale: number };
    duration: number;
  }
> = {
  eyebrow: { hidden: { opacity: 0, x: -12, y: 0, rotate: 0, scale: 1 }, duration: 0.45 },
  heading: { hidden: { opacity: 0, x: 0, y: 16, rotate: 0, scale: 1 }, duration: 0.6 },
  support: { hidden: { opacity: 0, x: 0, y: 10, rotate: 0, scale: 1 }, duration: 0.55 },
  accent: { hidden: { opacity: 0, x: 8, y: 8, rotate: -1, scale: 1 }, duration: 0.65 },
  visual: { hidden: { opacity: 0, x: 0, y: 22, rotate: 0, scale: 0.985 }, duration: 0.65 },
  default: { hidden: { opacity: 0, x: 0, y: 16, rotate: 0, scale: 1 }, duration: 0.55 },
};

const VISIBLE = { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 } as const;
const EASE = [0.16, 1, 0.3, 1] as const;

export function Reveal({
  children,
  delay = 0,
  as = 'div',
  className,
  variant = 'default',
}: {
  children: ReactNode;
  delay?: number;
  as?: 'div' | 'li';
  className?: string;
  variant?: RevealVariant;
}) {
  const reduceMotion = usePrefersReducedMotion();
  // Mounted flag via external-store snapshot (server=false matches SSR,
  // client=true after hydration): arms the hidden state only once React
  // is live, so content is never invisible before hydration or no-JS.
  const armed = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!armed || reduceMotion || shown) return;
    const el = ref.current;
    if (!el) return;
    // Already scrolled past (e.g. reload mid-page): show immediately
    // rather than leaving text hidden above the viewport.
    if (el.getBoundingClientRect().bottom < 0) {
      queueMicrotask(() => setShown(true));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: '-80px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [armed, reduceMotion, shown]);

  if (reduceMotion || !armed) {
    return as === 'li' ? (
      <li ref={ref as Ref<HTMLLIElement>} data-reveal-variant={variant} className={className}>
        {children}
      </li>
    ) : (
      <div ref={ref as Ref<HTMLDivElement>} data-reveal-variant={variant} className={className}>
        {children}
      </div>
    );
  }

  const cfg = VARIANTS[variant];
  const motionProps = {
    'data-reveal-variant': variant,
    className,
    initial: cfg.hidden,
    animate: shown ? VISIBLE : cfg.hidden,
    transition: { duration: cfg.duration, delay, ease: EASE },
  };

  return as === 'li' ? (
    <motion.li ref={ref as Ref<HTMLLIElement>} {...motionProps}>
      {children}
    </motion.li>
  ) : (
    <motion.div ref={ref as Ref<HTMLDivElement>} {...motionProps}>
      {children}
    </motion.div>
  );
}
