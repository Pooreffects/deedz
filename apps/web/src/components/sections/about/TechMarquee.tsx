// Technologies Mohamed has worked with professionally (M4.3), drawn from the
// verified experience in content/about.ts and this codebase's own stack.
// Full-bleed band (final polish): the caption sits on the page gutter while
// the ribbon itself spans the viewport edge to edge. Logos only — exposure,
// not equal mastery. Local Simple Icons assets (CC0), muted single fill.
const TECHNOLOGIES = [
  { name: 'JavaScript', src: '/tech/javascript.svg' },
  { name: 'TypeScript', src: '/tech/typescript.svg' },
  { name: 'React', src: '/tech/react.svg' },
  { name: 'Vue.js', src: '/tech/vuedotjs.svg' },
  { name: 'Next.js', src: '/tech/nextdotjs.svg' },
  { name: 'Nuxt', src: '/tech/nuxtdotjs.svg' },
  { name: 'Tailwind CSS', src: '/tech/tailwindcss.svg' },
  { name: 'Storybook', src: '/tech/storybook.svg' },
  { name: 'React Query', src: '/tech/reactquery.svg' },
  { name: 'SWR', src: '/tech/swr.svg' },
  { name: 'Jest', src: '/tech/jest.svg' },
  { name: 'React Testing Library', src: '/tech/testinglibrary.svg' },
  { name: 'Nx', src: '/tech/nx.svg' },
  { name: 'NestJS', src: '/tech/nestjs.svg' },
  { name: 'Go', src: '/tech/go.svg' },
  { name: '.NET', src: '/tech/dotnet.svg' },
  { name: 'Framer Motion', src: '/tech/framer.svg' },
];

function LogoTrack({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <ul
      aria-hidden={ariaHidden || undefined}
      aria-label={ariaHidden ? undefined : 'Technologies Mohamed has worked with'}
      className='flex items-center'
    >
      {TECHNOLOGIES.map((tech) => (
        <li key={tech.name} className='flex items-center gap-14 pr-14'>
          <img
            src={tech.src}
            alt=''
            width={28}
            height={28}
            className='h-7 w-auto shrink-0 opacity-75 transition-opacity duration-200 hover:opacity-100 md:h-8'
            loading='lazy'
          />
          <span className='sr-only'>{tech.name}</span>
        </li>
      ))}
    </ul>
  );
}

export function TechMarquee() {
  return (
    <div className='relative z-10 border-t border-border'>
      {/* Caption on the page gutter; the ribbon below breaks out full-bleed */}
      <div className='mx-auto w-full max-w-[1728px] px-[var(--page-gutter)] pt-9 md:pt-11'>
        <p className='font-mono text-[11px] tracking-[0.22em] text-fg-tertiary uppercase'>
          Technologies I’ve worked with
        </p>

        {/* Mobile/tablet: static arrangement within the gutter, no motion */}
        <ul
          aria-label='Technologies Mohamed has worked with'
          className='mt-6 flex flex-wrap items-center gap-x-8 gap-y-5 pb-9 md:pb-11 lg:hidden'
        >
          {TECHNOLOGIES.map((tech) => (
            <li key={tech.name}>
              <img
                src={tech.src}
                alt=''
                width={28}
                height={28}
                className='h-7 w-auto shrink-0 opacity-75 md:h-8'
                loading='lazy'
              />
              <span className='sr-only'>{tech.name}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Desktop: slow full-bleed ribbon, pauses on hover/focus;
          reduced motion stops it (globals.css) and leaves a static start. */}
      <div className='marquee-hover mt-7 hidden w-full overflow-hidden pb-10 lg:block [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]'>
        <div className='animate-marquee flex w-max items-center'>
          <LogoTrack />
          <LogoTrack ariaHidden />
        </div>
      </div>
    </div>
  );
}
