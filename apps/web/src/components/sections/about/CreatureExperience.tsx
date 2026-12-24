'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { ABOUT_CREATURE_STATES } from '@/content/about';
import { usePrefersReducedMotion } from '@/components/sections/home/Reveal';
import { SectionHeading } from '@/components/sections/home/SectionHeading';
import { CreatureSection } from './CreatureSection';

// Lazy: the R3F scene (three.js + GLB) never enters the initial bundle and
// only mounts when the section approaches the viewport on a capable device.
const CreatureScene = dynamic(() => import('./CreatureScene'), { ssr: false });

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

// Eligibility is a stable client capability (WebGL present, no save-data):
// computed once, cached, server snapshot false so hydration matches SSR.
let eligibilityCache: boolean | null = null;
function subscribeEligibility() {
  return () => undefined;
}
function getEligibilitySnapshot(): boolean {
  if (eligibilityCache === null) {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    eligibilityCache = !nav.connection?.saveData && hasWebGL();
  }
  return eligibilityCache;
}
function getEligibilityServerSnapshot(): boolean {
  return false;
}

function StateBlock({
  progress,
  range,
  output,
  index,
  total,
}: {
  progress: MotionValue<number>;
  range: [number, number, number, number];
  output: [number, number, number, number];
  index: number;
  total: number;
}) {
  const state = ABOUT_CREATURE_STATES[index];
  const opacity = useTransform(progress, range, output);
  const y = useTransform(progress, range, output.map((o) => (o === 1 ? 0 : 28)));
  return (
    <motion.article
      style={{ opacity, y }}
      className='absolute inset-x-0 bottom-0'
      aria-label={`${state.label}: ${state.title}`}
    >
      <p className='font-mono text-[11px] tracking-[0.18em] text-accent uppercase'>
        0{index + 1} / 0{total} — {state.label}
      </p>
      <h3 className='mt-3 text-2xl leading-tight font-bold text-fg md:text-3xl'>{state.title}</h3>
      <p className='mt-3 max-w-md leading-copy text-fg-secondary'>{state.body}</p>
    </motion.article>
  );
}

function Placeholder() {
  // Static stand-in while the model loads (same footprint, no layout shift):
  // concentric arcs echo the rings the scene later resolves into structure.
  return (
    <svg
      viewBox='0 0 800 600'
      className='absolute inset-0 h-full w-full'
      aria-hidden='true'
      focusable='false'
    >
      {[90, 140, 195, 255].map((r) => (
        <circle
          key={r}
          cx='400'
          cy='300'
          r={r}
          fill='none'
          stroke='var(--accent)'
          strokeOpacity={r === 90 ? 0.4 : 0.18}
          strokeWidth='1'
        />
      ))}
    </svg>
  );
}

// Curiosity-stage question marks: a few restrained typographic marks beside
// the creature (never over it) that emerge, drift slightly, and fade away as
// understanding takes over. Decorative HTML overlay — no 3D text geometry.
const QUESTION_MARKS = [
  { left: '13%', top: '30%', size: 44, base: 0.55 },
  { left: '23%', top: '58%', size: 28, base: 0.4 },
  { left: '7%', top: '17%', size: 24, base: 0.32 },
  { right: '11%', top: '38%', size: 38, base: 0.5 },
  { right: '19%', top: '64%', size: 26, base: 0.36 },
] as const;

function QuestionMark({
  progress,
  mark,
}: {
  progress: MotionValue<number>;
  mark: (typeof QUESTION_MARKS)[number];
}) {
  const opacity = useTransform(progress, [0, 0.07, 0.24, 0.36], [0, mark.base, mark.base, 0]);
  const y = useTransform(progress, [0, 0.36], [10, -14]);
  const style = {
    opacity,
    y,
    fontSize: mark.size,
    ...('left' in mark ? { left: mark.left } : { right: mark.right }),
    top: mark.top,
  };
  return (
    <motion.span
      style={style}
      className='pointer-events-none absolute font-mono leading-none text-accent select-none'
      aria-hidden='true'
    >
      ?
    </motion.span>
  );
}

// The stage mounts atomically in the eligible branch only: useScroll must
// attach to a live target element on first mount, otherwise framer-motion
// falls back to whole-page progress (the fallback branch has no stage div).
function CreatureStage({ nearViewport }: { nearViewport: boolean }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 30,
    restDelta: 0.0005,
  });

  return (
    <div ref={stageRef} className='relative h-[340vh] lg:h-[320vh]'>
      <div className='sticky top-0 flex h-[100dvh] items-center overflow-hidden'>
        {nearViewport ? (
          <div className='absolute inset-0'>
            <CreatureScene progress={progress} />
          </div>
        ) : (
          <div className='absolute inset-0' aria-hidden='true'>
            <Placeholder />
          </div>
        )}
        {QUESTION_MARKS.map((mark, i) => (
          <QuestionMark key={i} progress={progress} mark={mark} />
        ))}
        {/* Readability scrim where the narrative sits over the scene */}
        <div
          className='pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-bg via-bg/60 to-transparent'
          aria-hidden='true'
        />
        <div className='page-shell relative z-10 grid w-full grid-cols-1 lg:grid-cols-12'>
          <div className='relative mt-auto min-h-56 lg:col-span-5 lg:mt-0'>
            <StateBlock progress={progress} range={[-0.01, 0.06, 0.26, 0.36]} output={[1, 1, 1, 0]} index={0} total={3} />
            <StateBlock progress={progress} range={[0.3, 0.42, 0.58, 0.68]} output={[0, 1, 1, 0]} index={1} total={3} />
            <StateBlock progress={progress} range={[0.62, 0.74, 0.96, 1.01]} output={[0, 1, 1, 1]} index={2} total={3} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function CreatureExperience() {
  const reduceMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const capable = useSyncExternalStore(
    subscribeEligibility,
    getEligibilitySnapshot,
    getEligibilityServerSnapshot,
  );
  const eligible = capable && !reduceMotion;
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    if (!eligible || !sectionRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: '700px 0px' },
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [eligible]);

  // No-JS / reduced-motion / no-WebGL / save-data: the static section is the
  // complete story. The canvas only ever enhances it.
  if (!eligible) return <CreatureSection />;

  return (
    <section
      ref={sectionRef}
      aria-label='A visual metaphor in three states: curiosity, understanding, engineering'
      className='border-t border-border bg-bg'
    >
      <div className='page-shell pt-24 md:pt-36'>
        <SectionHeading
          eyebrow='Interlude — curiosity to structure'
          title='The creature is a metaphor, not a mascot.'
          intro='The creature isn’t me, and it isn’t a mascot. It’s DEEDZ’s visual metaphor for the way I approach engineering: curiosity first, understanding next, then the discipline to turn what I’ve learned into structure. Scroll through the stages to see that process take shape.'
        />
      </div>
      <CreatureStage nearViewport={nearViewport} />
    </section>
  );
}
