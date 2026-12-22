import Link from 'next/link';

const footerLinks = [
  { name: 'Services', href: '#services' },
  { name: 'Process', href: '#process' },
  { name: 'Playground', href: '#playground' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='mt-24 w-full px-4 pb-10 md:px-6'>
      <div className='page-shell'>
        <div className='surface relative overflow-hidden rounded-panel p-8 md:p-16'>
          {/* Subtle branding — static for performance */}
          <div
            aria-hidden='true'
            className='pointer-events-none absolute -right-6 -bottom-6 hidden opacity-[0.03] select-none lg:block'
          >
            <span className='font-heading text-[14rem] leading-none font-bold tracking-tighter'>DEEDZ</span>
          </div>

          <div className='relative grid gap-14 md:grid-cols-2'>
            <div className='space-y-6'>
              <Link href='/' className='flex items-center gap-2' aria-label='DEEDZ home'>
                <span className='h-4 w-4 rotate-45 rounded-sm bg-accent' />
                <span className='font-heading text-xl font-bold tracking-tighter uppercase'>DEEDZ</span>
              </Link>
              <p className='max-w-xs text-sm leading-relaxed text-fg-secondary'>
                Product engineering, built with intent. An independent,
                founder-led practice for designing, building and improving
                reliable software products.
              </p>
            </div>

            <nav aria-label='Footer' className='md:justify-items-end'>
              <h2 className='font-mono text-[10px] tracking-[0.3em] text-accent uppercase'>Index</h2>
              <ul className='mt-6 space-y-3'>
                {footerLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className='text-sm text-fg-secondary transition-colors hover:text-accent'
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className='mt-10 font-mono text-[10px] leading-relaxed tracking-[0.18em] text-fg-tertiary uppercase'>
                One engineer · Direct accountability
              </p>
            </nav>
          </div>

          <div className='relative mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 md:flex-row md:items-center'>
            <p className='font-mono text-[10px] tracking-[0.2em] text-fg-secondary uppercase'>
              © {currentYear} DEEDZ — Product engineering, built with intent
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
