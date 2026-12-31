'use client';

import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../home/Reveal';

const EASE = [0.16, 1, 0.3, 1] as const;

// Orbital Specification rings (static prototype concept B): eccentric,
// rotated hairline ellipses echoing the creature's understanding rings on
// About, with SPEC / BUILD / VERIFIED stations anchored to points on the
// rings. One finite entrance only (~950ms): the geometry arrives from
// beyond the right edge (17vw desktop / 40px mobile), rotating −6° (−3°
// mobile) and scaling 0.95 (0.97 mobile) into its exact resting
// composition; stations resolve in a short stagger and the registration
// mark locks in last. Once settled, a separate inner wrapper carries a
// slow CSS ambient loop (globals.css `.orbital-ambient`: ~4px vertical
// drift, ~1° rock, 21s ease-in-out) so entrance and loop transforms never
// conflict, and three satellite markers glide along their ring arcs
// (transform keyframes sampled from the ring ellipses and linearly
// interpolated — dense points give a smooth glide; 13–21s out-and-back
// cycles at offset phases so the motion stays organic, not synchronized).
// On hover-capable pointers the hero hover subtly enlarges just the
// satellites (CSS, details only); touch never needs interaction. No JS
// animation loop, no scroll linkage. Reduced motion
// renders the complete static composition immediately (plain wrapper, no
// ambient class; the shared useSyncExternalStore hook flips reliably,
// unlike framer-motion's useReducedMotion in this build). The mobile
// SPEC marker rides its node on the middle
// ring (desktop SPEC station is cropped off-screen there).
export function OrbitalRings() {
  const reduceMotion = usePrefersReducedMotion();
  const compact =
    typeof window !== 'undefined' && window.innerWidth < 1024;

  const outerClassName =
    'pointer-events-none absolute -top-[10%] -right-[58%] aspect-square w-[135vw] lg:top-1/2 lg:-right-[15%] lg:w-[57vw] lg:max-w-[840px] lg:-translate-y-1/2';

  const composition = (
      <div className={reduceMotion ? 'h-full w-full' : 'orbital-ambient h-full w-full'}>
      <svg
        viewBox='0 0 800 800'
        className='h-full w-full text-accent opacity-70 lg:opacity-100'
        aria-hidden='true'
        focusable='false'
      >
        {/* outer + middle rings */}
        <g transform='rotate(-7 400 400)'>
          <ellipse cx='400' cy='400' rx='355' ry='238' fill='none' stroke='currentColor' strokeWidth='1' opacity='0.3' />
          <ellipse cx='415' cy='385' rx='285' ry='196' fill='none' stroke='currentColor' strokeWidth='1.25' opacity='0.45' />
          {/* Satellite markers gliding along their ring arcs (keyframe
              translates sampled from each ring ellipse, out-and-back over
              13–21s at offset phases; nested so the framer transform does
              not override the ring rotation). The inner hover group only
              scales on hover-capable pointers (globals.css). */}
          <motion.g
            animate={
              reduceMotion
                ? undefined
                : {
                    x: [21.1, 43, 65.6, 88.9, 65.6, 43, 21.1, 0, -20.1, -39.1, -57, -73.6, -73.6, -57, -39.1, -20.1, 0],
                    y: [-8.8, -16.5, -23.2, -28.9, -23.2, -16.5, -8.8, 0, 9.7, 20.4, 31.9, 44.2, 44.2, 31.9, 20.4, 9.7, 0],
                    opacity: [0.98, 0.92, 0.83, 0.72, 0.83, 0.92, 0.98, 1, 0.98, 0.92, 0.83, 0.72, 0.72, 0.83, 0.92, 0.98, 1],
                  }
            }
            transition={{ duration: 17, repeat: Infinity, ease: 'linear' }}
          >
            <g className='orbital-satellite-hover'>
              <path d='M196 196 L205 205 L196 214 L187 205 Z' fill='currentColor' />
            </g>
          </motion.g>
          <motion.g
            animate={
              reduceMotion
                ? undefined
                : {
                    x: [-22.2, -13.9, -6.4, 0, 5.4, 9.9, 13.3, 15.6, 15.6, 13.3, 9.9, 5.4, 0, -6.4, -13.9, -22.2, -31.5],
                    y: [32.4, 21.9, 11.1, 0, -11.4, -22.9, -34.7, -46.6, -46.6, -34.7, -22.9, -11.4, 0, 11.1, 21.9, 32.4, 42.6],
                    opacity: [0.83, 0.92, 0.98, 1, 0.98, 0.92, 0.83, 0.72, 0.72, 0.83, 0.92, 0.98, 1, 0.98, 0.92, 0.83, 0.72],
                  }
            }
            transition={{ duration: 13, repeat: Infinity, ease: 'linear' }}
          >
            <g className='orbital-satellite-hover'>
              <circle cx='683' cy='452' r='6' fill='none' stroke='currentColor' strokeWidth='1.25' />
              <circle cx='683' cy='452' r='2' fill='currentColor' />
            </g>
          </motion.g>
        </g>
        {/* tick ring */}
        <g transform='rotate(9 400 400)'>
          <ellipse
            cx='400'
            cy='400'
            rx='325'
            ry='215'
            fill='none'
            stroke='currentColor'
            strokeWidth='5'
            strokeDasharray='1 16'
            opacity='0.16'
          />
          <motion.g
            animate={
              reduceMotion
                ? undefined
                : {
                    x: [-18.8, -38.1, -58.1, -78.4, -78.4, -58.1, -38.1, -18.8, 0, 18.1, 35.4, 51.8, 67.4, 51.8, 35.4, 18.1, 0],
                    y: [-6.6, -12.4, -17.4, -21.4, -21.4, -17.4, -12.4, -6.6, 0, 7.4, 15.6, 24.5, 34.1, 24.5, 15.6, 7.4, 0],
                    opacity: [0.98, 0.92, 0.83, 0.72, 0.72, 0.83, 0.92, 0.98, 1, 0.98, 0.92, 0.83, 0.72, 0.83, 0.92, 0.98, 1],
                  }
            }
            transition={{ duration: 21, repeat: Infinity, ease: 'linear' }}
          >
            <g className='orbital-satellite-hover'>
              <path d='M553 214 H571 M562 205 V223' stroke='currentColor' strokeWidth='1.5' />
              <circle cx='562' cy='214' r='1.8' fill='currentColor' />
            </g>
          </motion.g>
        </g>
        {/* inner ring */}
        <g transform='rotate(-7 400 400)'>
          <ellipse cx='400' cy='400' rx='205' ry='142' fill='none' stroke='currentColor' strokeWidth='1.5' opacity='0.6' />
        </g>
        {/* registration details lock in last */}
        <motion.g
          initial={reduceMotion ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.62, ease: EASE }}
        >
          <circle cx='400' cy='400' r='104' fill='none' stroke='currentColor' strokeWidth='1' opacity='0.75' />
          <path d='M390 400 H410 M400 390 V410' stroke='currentColor' strokeWidth='1.25' opacity='0.8' />
        </motion.g>

        {/* stations resolve shortly after the geometry settles */}
        <motion.g
          transform='rotate(-7 400 400)'
          initial={reduceMotion ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.35, ease: EASE }}
        >
          <circle cx='563' cy='239' r='4' fill='currentColor' />
          <text x='563' y='214' textAnchor='middle' fill='currentColor' opacity='0.9' className='font-mono text-[15px]' letterSpacing='3'>
            SPEC
          </text>
          <circle cx='578' cy='546' r='3.5' fill='currentColor' />
          <text x='564' y='552' textAnchor='end' fill='currentColor' opacity='0.9' className='hidden font-mono text-[15px] lg:block' letterSpacing='3'>
            BUILD
          </text>
        </motion.g>
        <motion.g
          transform='rotate(-7 400 400)'
          initial={reduceMotion ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.5, ease: EASE }}
        >
          <circle cx='207' cy='351' r='3' fill='currentColor' />
          <text x='192' y='357' textAnchor='end' fill='currentColor' opacity='0.9' className='hidden font-mono text-[15px] lg:block' letterSpacing='3'>
            VERIFIED
          </text>
        </motion.g>
        {/* mobile SPEC marker on the middle ring */}
        <motion.g
          transform='rotate(-7 400 400)'
          className='lg:hidden'
          initial={reduceMotion ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.35, ease: EASE }}
        >
          <circle cx='182' cy='273' r='5' fill='currentColor' />
          <text x='197' y='278' fill='currentColor' opacity='0.95' className='font-mono text-[17px]' letterSpacing='3'>
            SPEC
          </text>
        </motion.g>
      </svg>
      </div>
  );

  // Reduced motion: branch to a plain wrapper (not merely initial=false,
  // which framer only reads at mount) so the complete static composition
  // shows with no entrance and no loops of any kind.
  if (reduceMotion) {
    return (
      <div data-testid='orbital-rings' className={outerClassName}>
        {composition}
      </div>
    );
  }

  return (
    <motion.div
      data-testid='orbital-rings'
      className={outerClassName}
      initial={{
        opacity: 0,
        x: compact ? 40 : '17vw',
        rotate: compact ? -3 : -6,
        scale: compact ? 0.97 : 0.95,
      }}
      animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
      transition={{ duration: 0.95, ease: EASE }}
    >
      {composition}
    </motion.div>
  );
}
