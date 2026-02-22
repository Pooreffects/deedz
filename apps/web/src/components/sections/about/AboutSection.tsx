'use client';

import { useRef } from 'react';
import { ABOUT_NARRATIVE } from '@/content/about';
import { AboutNarrativeBlock } from './AboutNarrativeBlock';
import { AboutCanvas } from './AboutCanvas';
import { useScrollChapters } from '@/hooks/useScrollChapters';
import { SvgOverlay } from '@/components/ui/SvgOverlay';

const aboutSvg = `<svg viewBox='0 0 1000 1000' xmlns='http://www.w3.org/2000/svg'>
  <path d='M150,300 L400,200 L650,400 L850,250' stroke='#999999' fill='none' stroke-width='0.3' stroke-dasharray='6 6' opacity='0.3'/>
  <path d='M200,700 L450,550 L700,800 L900,650' stroke='#999999' fill='none' stroke-width='0.3' stroke-dasharray='6 6' opacity='0.3'/>
  <circle cx='150' cy='300' r='4' fill='#ff5733' opacity='0.6'/>
  <circle cx='400' cy='200' r='3' fill='#525252' opacity='0.5'/>
  <circle cx='650' cy='400' r='5' fill='#ff5733' opacity='0.6'/>
  <circle cx='850' cy='250' r='3' fill='#525252' opacity='0.5'/>
  <circle cx='200' cy='700' r='4' fill='#525252' opacity='0.5'/>
  <circle cx='450' cy='550' r='5' fill='#ff5733' opacity='0.6'/>
  <circle cx='700' cy='800' r='3' fill='#525252' opacity='0.5'/>
  <circle cx='900' cy='650' r='4' fill='#525252' opacity='0.5'/>
</svg>`;
export function AboutSection() {
  const ref = useRef<HTMLElement | null>(null);

  const { entrances, activeChapter } = useScrollChapters(
    ref,
    ABOUT_NARRATIVE.length,
  );

  return (
    <section
      ref={ref}
      className='relative w-full flex bg-bg '
      style={{
        height: `${ABOUT_NARRATIVE.length * 150}vh`,
      }}
    >
      <SvgOverlay
        svg={aboutSvg}
        position='absolute'
        animation='slow-drift 25s ease-in-out infinite alternate'
        backgroundSize='1000px 1000px'
        opacity={0.3}
        zIndex={0}
      />
      
      {/* Narrative Stage */}
      <div className='sticky top-0 h-screen w-[60%] flex items-center'>
        <div className='w-full pl-[6vw] pr-[4vw]'>
          <AboutNarrativeBlock
            entrances={entrances}
            activeChapter={activeChapter}
          />
        </div>
      </div>

      {/* Canvas Stage */}
      <div className='sticky top-0 h-screen w-[40%] flex items-center justify-center'>
        <AboutCanvas entrances={entrances} activeChapter={activeChapter} />
      </div>
    </section>
  );
}
