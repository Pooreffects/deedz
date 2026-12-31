// Technologies Mohamed has worked with professionally (M4.3), drawn from the
// verified experience in content/about.ts and this codebase's own stack.
// Full-bleed band (final polish): the caption sits on the page gutter while
// the ribbon itself spans the viewport edge to edge. Logos only — exposure,
// not equal mastery. Local Simple Icons assets (CC0), muted single fill.
interface Technology {
  name: string;
  src: string;
  // Darker-fill variant shown only under a `.light` ancestor (light theme):
  // thin-stroke marks at the shared #AEB6BA fill composite to ~1.5:1 on the
  // cream canvas. Identical artwork/proportions; fill #55626B composites to
  // ~3.3:1. Solid marks need no variant and keep the original asset.
  darkSrc?: string;
}

const TECHNOLOGIES: Technology[] = [
  { name: 'JavaScript', src: '/tech/javascript.svg' },
  { name: 'TypeScript', src: '/tech/typescript.svg' },
  { name: 'React', src: '/tech/react.svg', darkSrc: '/tech/react-dark.svg' },
  { name: 'Vue.js', src: '/tech/vuedotjs.svg' },
  { name: 'Next.js', src: '/tech/nextdotjs.svg' },
  { name: 'Nuxt', src: '/tech/nuxtdotjs.svg', darkSrc: '/tech/nuxtdotjs-dark.svg' },
  { name: 'Tailwind CSS', src: '/tech/tailwindcss.svg', darkSrc: '/tech/tailwindcss-dark.svg' },
  { name: 'Storybook', src: '/tech/storybook.svg' },
  { name: 'React Query', src: '/tech/reactquery.svg', darkSrc: '/tech/reactquery-dark.svg' },
  { name: 'SWR', src: '/tech/swr.svg', darkSrc: '/tech/swr-dark.svg' },
  { name: 'Jest', src: '/tech/jest.svg', darkSrc: '/tech/jest-dark.svg' },
  { name: 'React Testing Library', src: '/tech/testinglibrary.svg', darkSrc: '/tech/testinglibrary-dark.svg' },
  { name: 'Nx', src: '/tech/nx.svg' },
  { name: 'NestJS', src: '/tech/nestjs.svg' },
  { name: 'Go', src: '/tech/go.svg', darkSrc: '/tech/go-dark.svg' },
  { name: '.NET', src: '/tech/dotnet.svg', darkSrc: '/tech/dotnet-dark.svg' },
  { name: 'Framer Motion', src: '/tech/framer.svg' },
];

function LogoImg({ tech, className }: { tech: Technology; className: string }) {
  return (
    <>
      <img
        src={tech.src}
        alt=''
        width={48}
        height={48}
        loading='lazy'
        className={tech.darkSrc ? `${className} [.light_&]:hidden` : className}
      />
      {tech.darkSrc ? (
        <img
          src={tech.darkSrc}
          alt=''
          width={48}
          height={48}
          loading='lazy'
          className={`hidden [.light_&]:block ${className}`}
        />
      ) : null}
    </>
  );
}

function LogoTrack({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <ul
      aria-hidden={ariaHidden || undefined}
      aria-label={ariaHidden ? undefined : 'Tools I’ve put to work'}
      className='flex items-center'
    >
      {TECHNOLOGIES.map((tech) => (
        <li key={tech.name} className='flex items-center gap-16 pr-16'>
          <LogoImg
            tech={tech}
            className='h-10.5 w-auto shrink-0 opacity-75 transition-opacity duration-200 hover:opacity-100 lg:h-12'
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
      <div className='mx-auto w-full max-w-432 px-(--page-gutter) pt-10 md:pt-12'>

        {/* Mobile/tablet: static arrangement within the gutter, no motion */}
        <ul
          aria-label='Tools I’ve put to work'
          className='mt-7 flex flex-wrap items-center gap-x-10 gap-y-6 pb-10 md:pb-12 lg:hidden'
        >
          {TECHNOLOGIES.map((tech) => (
            <li key={tech.name}>
              <LogoImg tech={tech} className='h-[42px] w-auto shrink-0 opacity-75 md:h-12' />
              <span className='sr-only'>{tech.name}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Desktop: slow full-bleed ribbon, pauses on hover/focus;
          reduced motion stops it (globals.css) and leaves a static start. */}
      <div className='marquee-hover mt-9 hidden w-full overflow-hidden pb-12 lg:block [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]'>
        <div className='animate-marquee flex w-max items-center'>
          <LogoTrack />
          <LogoTrack ariaHidden />
        </div>
      </div>
    </div>
  );
}
