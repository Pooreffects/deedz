'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const navLinks = [
  { name: 'Services', href: '/services' },
  { name: 'Process', href: '/#process' },
  { name: 'Playground', href: '/#playground' },
  { name: 'About', href: '/#about' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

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

  return (
    <nav className='pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center px-4 pt-4 md:px-6 md:pt-6'>
      <div
        className={`pointer-events-auto flex w-full max-w-5xl items-center justify-between rounded-full px-5 py-2.5 will-change-transform transition-all duration-300 ${
          scrolled || menuOpen ? 'glass-panel' : 'border border-transparent'
        }`}
      >
        {/* Logo */}
        <Link href='/' className='group flex items-center gap-2.5' aria-label='DEEDZ home'>
          <span className='h-5 w-5 rotate-45 rounded-sm bg-accent transition-transform duration-500 ease-fluid group-hover:rotate-90' />
          <span className='font-heading text-lg font-bold tracking-tighter'>DEEDZ</span>
        </Link>

        {/* Desktop links */}
        <div className='hidden items-center gap-8 md:flex'>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className='font-mono text-[10px] tracking-[0.2em] text-fg-secondary uppercase transition-colors hover:text-accent'
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className='flex items-center gap-2'>
          <Link
            href='/#contact'
            className='inline-flex min-h-11 items-center rounded-full bg-accent px-5 font-mono text-[10px] font-bold tracking-widest text-accent-fg uppercase transition-colors hover:bg-fg active:scale-95'
          >
            Contact
          </Link>

          {/* Mobile menu control */}
          <button
            ref={menuButtonRef}
            type='button'
            className='inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border-strong font-mono text-[10px] tracking-[0.2em] text-fg uppercase transition-colors hover:border-fg md:hidden'
            aria-expanded={menuOpen}
            aria-controls='mobile-menu'
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {menuOpen ? (
        <div
          id='mobile-menu'
          className='glass-panel pointer-events-auto mt-2 w-full max-w-5xl rounded-panel p-2 md:hidden'
        >
          <ul className='flex flex-col'>
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className='flex min-h-12 items-center rounded-card px-4 font-mono text-xs tracking-[0.2em] text-fg uppercase transition-colors hover:bg-surface hover:text-accent'
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href='/#contact'
                onClick={() => setMenuOpen(false)}
                className='flex min-h-12 items-center rounded-card px-4 font-mono text-xs tracking-[0.2em] text-fg uppercase transition-colors hover:bg-surface hover:text-accent'
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      ) : null}
    </nav>
  );
}
