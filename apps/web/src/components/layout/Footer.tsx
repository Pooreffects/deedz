import Link from 'next/link';
import { PROJECT_ENQUIRY_MAILTO } from '@/content/contact';
import { LogoMark } from '@/components/brand/LogoMark';

const GITHUB_URL = 'https://github.com/Pooreffects/deedz';

const footerLinks = [
  { name: 'Services', href: '/services' },
  { name: 'Process', href: '/#process' },
  { name: 'Playground', href: '/playground' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/#contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='border-t border-border bg-bg'>
      <div className='page-shell pt-20 pb-10 md:pt-28'>
        {/* Closing invitation */}
        <div className='max-w-3xl'>
          <p className='flex items-center gap-3 font-mono text-label tracking-[0.18em] text-accent uppercase'>
            <span className='inline-block h-px w-10 bg-accent' aria-hidden='true' />
            Start a project
          </p>
          <h2 className='mt-6 text-[clamp(2.25rem,6vw,4.5rem)] leading-[1.02] font-bold tracking-[-0.02em] text-fg'>
            <a
              href={PROJECT_ENQUIRY_MAILTO}
              className='group inline-flex flex-wrap items-baseline gap-x-4 transition-colors duration-200 hover:text-accent'
            >
              Discuss a project.
              <span
                aria-hidden='true'
                className='text-accent transition-transform duration-200 group-hover:translate-x-1.5'
              >
                →
              </span>
            </a>
          </h2>
          <p className='measure-reading mt-6 leading-copy text-fg-secondary'>
            Tell me what you are building and where you have reached. You will
            deal directly with me, with no hand-offs and no sales funnel.
          </p>
        </div>

        {/* Brand, navigation, contact */}
        <div className='mt-16 grid gap-12 border-t border-border pt-12 md:mt-20 md:grid-cols-12'>
          <div className='md:col-span-5'>
            <Link href='/' className='flex items-center gap-2.5' aria-label='DEEDZ home'>
              <LogoMark className='h-8 w-8 shrink-0 text-brand' />
              <span className='font-heading text-2xl font-bold tracking-tighter uppercase'>DEEDZ</span>
            </Link>
            <p className='mt-5 max-w-sm leading-copy text-fg-secondary'>
              Product engineering, built with intent. I’m Mohamed Benabdellah, a
              full-stack product engineer. DEEDZ is how I design, build and
              improve reliable software products, independently and end to end.
            </p>
            <p className='mt-8 font-mono text-[11px] leading-relaxed tracking-[0.18em] text-fg-tertiary uppercase'>
              One engineer · Direct accountability
            </p>
          </div>

          <nav aria-label='Footer' className='md:col-span-3'>
            <h3 className='font-mono text-[11px] tracking-[0.24em] text-fg-tertiary uppercase'>
              Navigate
            </h3>
            <ul className='mt-5 space-y-1'>
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className='inline-block py-1.5 text-base text-fg-secondary transition-colors hover:text-accent'
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className='md:col-span-4'>
            <h3 className='font-mono text-[11px] tracking-[0.24em] text-fg-tertiary uppercase'>
              Contact
            </h3>
            <ul className='mt-5 space-y-1'>
              <li>
                <a
                  href={PROJECT_ENQUIRY_MAILTO}
                  className='group inline-flex items-center gap-2 py-1.5 text-base font-medium text-fg-secondary transition-colors hover:text-accent'
                >
                  Discuss a project
                  <span
                    aria-hidden='true'
                    className='text-sm transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
                  >
                    ↗
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={GITHUB_URL}
                  target='_blank'
                  rel='noreferrer'
                  className='group inline-flex items-center gap-2 py-1.5 text-base text-fg-secondary transition-colors hover:text-accent'
                >
                  DEEDZ on GitHub
                  <span aria-hidden='true' className='text-sm transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5'>
                    ↗
                  </span>
                </a>
              </li>
            </ul>
            <p className='mt-5 max-w-xs text-sm leading-relaxed text-fg-tertiary'>
              Temporary contact address while DEEDZ’s branded domain email is
              being set up.
            </p>
          </div>
        </div>

        {/* Signature wordmark */}
        <div aria-hidden='true' className='mt-16 overflow-hidden select-none md:mt-20'>
          <p className='text-center text-[clamp(4.5rem,18vw,16rem)] leading-[0.82] font-bold tracking-[-0.04em] text-fg'>
            DEEDZ<span className='text-brand'>.</span>
          </p>
        </div>

        {/* Legal line */}
        <div className='mt-10 flex flex-col gap-3 border-t border-border pt-6 md:flex-row md:items-center md:justify-between'>
          <p className='font-mono text-[11px] tracking-[0.16em] text-fg-secondary uppercase'>
            © {currentYear} DEEDZ · Product engineering, built with intent
          </p>
          <p className='font-mono text-[11px] tracking-[0.16em] text-fg-tertiary uppercase'>
            Independent practice · Founder-led
          </p>
        </div>
      </div>
    </footer>
  );
}
