'use client';

import { RefObject, useMemo, useState } from 'react';
import {
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion';

import { ScrollChaptersReturn } from '@/types/scroll';

export function useScrollChapters(
  ref: RefObject<HTMLElement | null>,
  totalChapters: number,
): ScrollChaptersReturn {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  // Faster, critically damped spring for smoother yet responsive follow
  const smooth = useSpring(scrollYProgress, {
    mass: 0.5,
    stiffness: 200,
    damping: 20,
  });

  // Entrances – now driven by the more responsive smooth value
  const canvasEntrance = useTransform(smooth, [0, 0.12], [0, 1]);
  const narrativeEntrance = useTransform(smooth, [0.06, 0.18], [0, 1]);

  // Chapter changes derived from raw scroll for instant updates
  const rawChapterTimeline = useTransform(
    scrollYProgress,
    [0.1, 0.9],
    [0, totalChapters],
  );
  const rawChapterIndex = useTransform(rawChapterTimeline, (v) =>
    Math.floor(v),
  );

  const [activeChapter, setActiveChapter] = useState(0);
  useMotionValueEvent(rawChapterIndex, 'change', setActiveChapter);

  const entrances = useMemo(
    () => ({
      canvas: canvasEntrance,
      narrative: narrativeEntrance,
    }),
    [canvasEntrance, narrativeEntrance],
  );

  return { entrances, activeChapter };
}
