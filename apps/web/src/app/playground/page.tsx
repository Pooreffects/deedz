import type { Metadata } from 'next';
import { PLAYGROUND_DESCRIPTION, pageMetadata, webPageJsonLd } from '@/content/site';
import { TraceExplorer } from '@/components/playground/TraceExplorer';
import { Reveal } from '@/components/sections/home/Reveal';

export const metadata: Metadata = pageMetadata({
  title: 'Playground | DEEDZ',
  description: PLAYGROUND_DESCRIPTION,
  path: '/playground',
});

export default function PlaygroundPage() {
  return (
    <section data-cursor-scope='' className='bg-bg'>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              path: '/playground',
              title: 'Playground | DEEDZ',
              description: PLAYGROUND_DESCRIPTION,
            }),
          ),
        }}
      />
      <div className='page-shell pt-36 pb-24 md:pt-44 md:pb-32'>
        <Reveal variant='eyebrow' className='mb-6'>
          <p className='flex items-center gap-3 font-mono text-label tracking-[0.18em] text-accent uppercase'>
            <span className='inline-block h-px w-10 bg-accent' aria-hidden='true' />
            Playground: Agent Trace Explorer
          </p>
        </Reveal>
        <Reveal variant='heading' delay={0.07}>
          <h1 className='max-w-[14ch] text-balance text-[clamp(2.75rem,6.5vw,5rem)] leading-[1.02] font-bold tracking-[-0.02em] text-fg'>
            Proof, not promises.
          </h1>
        </Reveal>
        <Reveal variant='support' delay={0.14} className='mt-8'>
          <p className='measure-reading text-lead leading-copy text-fg-secondary'>
            A recorded execution you can take apart: spans on their lanes, events on the
            timeline, failures and retries you can step through frame by frame. Replay is
            deterministic and local, the same discipline I bring to client work, made
            inspectable.
          </p>
        </Reveal>

        <Reveal variant='visual' delay={0.1} className='mt-14 md:mt-20'>
          <TraceExplorer />
        </Reveal>
      </div>
    </section>
  );
}
