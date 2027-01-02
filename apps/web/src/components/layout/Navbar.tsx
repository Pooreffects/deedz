'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { PROJECT_ENQUIRY_MAILTO } from '@/content/contact';
import { LogoMark } from '@/components/brand/LogoMark';
import { ThemeToggle } from './ThemeToggle';

const navLinks = [
  { name: 'Services', href: '/services' },
  { name: 'Process', href: '/#process' },
  { name: 'Playground', href: '/playground' },
  { name: 'About', href: '/about' },
];

// Editorial masthead (M4.3): full-width bar, wordmark + professional descriptor
// lockup, hairline instead of a boxed pill. Behaviour unchanged — transparent
// at top, restrained glass + hairline after scrolling, same mobile menu.
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  const isActive = (href: string) => href.startsWith('/') && !href.includes('#') && pathname === href;

  // Transparent at the top of the page; glass surface after scrolling past
  // a small threshold. State only changes when crossing the threshold.
  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const onDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    desktopQuery.addEventListener('change', onDesktop);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      desktopQuery.removeEventListener('change', onDesktop);
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <nav data-cursor-scope='' className='pointer-events-none fixed inset-x-0 top-0 z-50'>
      <div
        className={`pointer-events-auto border-b transition-all duration-300 ${
          solid ? 'border-border bg-bg/70 backdrop-blur-xl' : 'border-transparent bg-transparent'
        }`}
      >
        <div className='mx-auto flex h-[4.5rem] w-full max-w-[1728px] items-center justify-between gap-6 px-[var(--page-gutter)]'>
          {/* Brand lockup: wordmark + professional descriptor */}
          <Link href='/' className='group flex min-w-0 items-center gap-3' aria-label='DEEDZ home'>
            <LogoMark className='h-7 w-7 shrink-0 text-brand' />
            <span className='font-heading text-lg font-bold tracking-tight text-fg transition-colors duration-200 group-hover:text-accent'>
              DEEDZ
            </span>
            <span className='ml-2 hidden border-l border-border pl-4 lg:block'>
              <span className='block font-mono text-[10px] leading-tight tracking-[0.18em] text-fg-secondary uppercase'>
                Mohamed Benabdellah
              </span>
              <span className='mt-0.5 block font-mono text-[9px] leading-tight tracking-[0.18em] text-fg-tertiary uppercase'>
                Full-stack Product Engineer
              </span>
            </span>
          </Link>

          {/* Right cluster: desktop links + Contact, the single theme switch
              (beside Contact on desktop, before Contact on mobile), then the
              mobile actions. One toggle instance serves both viewports. */}
          <div className='flex items-center gap-2 md:gap-4'>
          {/* Desktop links with active-page hairline */}
          <div className='hidden items-center gap-9 md:flex'>
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`group relative py-2 font-mono text-[10px] tracking-[0.2em] uppercase transition-colors duration-200 ${
                    active ? 'text-fg' : 'text-fg-secondary hover:text-accent'
                  }`}
                >
                  {link.name}
                  {/* Editorial underline: grows left-to-right on hover/focus
                      (plus a small terminal dot at its end); the active route
                      keeps it permanently. Absolute positioning, so no layout
                      shift; the global reduced-motion rule snaps the reveal. */}
                  <span
                    aria-hidden='true'
                    className={`absolute right-0 -bottom-0.5 left-0 h-px origin-left bg-accent transition-transform duration-300 ease-emphasis after:absolute after:-top-[2px] after:right-0 after:h-[5px] after:w-[3px] after:rounded-full after:bg-accent ${
                      active
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100'
                    }`}
                  />
                </Link>
              );
            })}
            <a
              href={PROJECT_ENQUIRY_MAILTO}
              className='group inline-flex min-h-11 items-center gap-2 rounded-full border border-border-strong px-5 font-mono text-[10px] font-bold tracking-[0.18em] text-fg uppercase transition duration-200 hover:border-accent hover:text-accent active:scale-[0.97]'
            >
              Contact
              <span aria-hidden='true' className='transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5'>
                ↗
              </span>
            </a>
          </div>

          <ThemeToggle />

          {/* Mobile actions */}
          <div className='flex items-center gap-2 md:hidden'>
            <a
              href={PROJECT_ENQUIRY_MAILTO}
              className='inline-flex min-h-11 items-center rounded-full border border-border-strong px-4 font-mono text-[10px] font-bold tracking-[0.18em] text-fg uppercase transition duration-200 hover:border-accent hover:text-accent active:scale-[0.97]'
            >
              Contact
            </a>
            <button
              ref={menuButtonRef}
              type='button'
              className='inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border-strong px-4 font-mono text-[10px] tracking-[0.2em] text-fg uppercase transition duration-200 hover:border-fg active:scale-[0.97]'
              aria-expanded={menuOpen}
              aria-controls='mobile-menu'
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
          </div>
        </div>
      </div>

      {/* Mobile menu panel */}
      {menuOpen ? (
        <div
          id='mobile-menu'
          className='pointer-events-auto border-b border-border bg-bg/85 backdrop-blur-xl md:hidden'
        >
          <ul className='mx-auto w-full max-w-[1728px] px-[var(--page-gutter)] py-3'>
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-12 items-center rounded-card px-3 text-base font-medium transition-colors ${
                    isActive(link.href) ? 'text-accent' : 'text-fg hover:bg-surface hover:text-accent'
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={PROJECT_ENQUIRY_MAILTO}
                onClick={() => setMenuOpen(false)}
                className='flex min-h-12 items-center rounded-card px-3 text-base font-medium text-fg transition-colors hover:bg-surface hover:text-accent'
              >
                Contact ↗
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </nav>
  );
}
