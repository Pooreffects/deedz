'use client';

import { useEffect, useState } from 'react';

// Theme preference: a single-key localStorage contract shared with the inline
// pre-paint init script in layout.tsx (which reads the same key).
export const THEME_STORAGE_KEY = 'deedz-theme';

type Theme = 'dark' | 'light';

function applyTheme(theme: Theme): void {
  const root = document.documentElement;
  root.classList.toggle('light', theme === 'light');
  root.classList.toggle('dark', theme === 'dark');
  root.dataset.theme = theme;
}

function readStoredTheme(): Theme | null {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

/**
 * Custom plug/sun theme switch (inline SVG, no icon dependency).
 *
 * Two states share one centre-and-spokes geometry on a 24x24 grid:
 * - light theme active -> sun (circle hub + rays)
 * - dark theme active -> plug (two prongs, body, cord) whose prongs/cord sit
 *   where the sun's top/bottom rays sit, so the forms rotate/fade into each
 *   other instead of swapping abruptly.
 *
 * The accessible name always describes the action ("Switch to … theme").
 * The global prefers-reduced-motion rule collapses the transition duration.
 *
 * State starts at the server-rendered default (dark) to avoid hydration
 * mismatch, then syncs from the <html> classes the pre-paint init script set.
 * System changes are followed only while no explicit choice is stored.
 */
export function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const syncFromDocument = () =>
      setIsLight(document.documentElement.classList.contains('light'));
    syncFromDocument();

    const systemQuery = window.matchMedia('(prefers-color-scheme: light)');
    const onSystemChange = (event: MediaQueryListEvent) => {
      if (readStoredTheme()) return; // explicit choice wins over the OS
      const theme: Theme = event.matches ? 'light' : 'dark';
      applyTheme(theme);
      setIsLight(theme === 'light');
    };
    systemQuery.addEventListener('change', onSystemChange);

    // Another tab's explicit choice (or clearing it) is honoured immediately.
    const onStorage = (event: StorageEvent) => {
      if (event.key !== null && event.key !== THEME_STORAGE_KEY) return;
      const stored = readStoredTheme();
      const theme: Theme = stored ?? (systemQuery.matches ? 'light' : 'dark');
      applyTheme(theme);
      setIsLight(theme === 'light');
    };
    window.addEventListener('storage', onStorage);

    return () => {
      systemQuery.removeEventListener('change', onSystemChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const handleToggle = () => {
    const next: Theme = document.documentElement.classList.contains('light')
      ? 'dark'
      : 'light';
    applyTheme(next);
    setIsLight(next === 'light');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private mode, quota, policy): the theme
      // still switches for this session, it just cannot persist.
    }
  };

  return (
    <button
      type='button'
      onClick={handleToggle}
      aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
      className='inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border-strong text-fg transition duration-200 hover:border-accent hover:text-accent active:scale-95'
    >
      <svg
        width='20'
        height='20'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        strokeLinecap='round'
        strokeLinejoin='round'
        aria-hidden='true'
        focusable='false'
        className='overflow-visible'
      >
        {/* Sun state (light theme active) */}
        <g
          className={`transition-all duration-300 ease-emphasis ${
            isLight ? 'rotate-0 opacity-100' : 'rotate-90 scale-50 opacity-0'
          }`}
          style={{ transformOrigin: '12px 12px' }}
        >
          <circle cx='12' cy='12' r='3.6' />
          <path d='M12 2.6v2.4M12 19v2.4M2.6 12H5M19 12h2.4M5.2 5.2l1.7 1.7M17.1 17.1l1.7 1.7M18.8 5.2l-1.7 1.7M6.9 17.1l-1.7 1.7' />
        </g>
        {/* Plug state (dark theme active): prongs and cord occupy the sun
            ray positions, sharing the same centre hub geometry. */}
        <g
          className={`transition-all duration-300 ease-emphasis ${
            isLight ? '-rotate-90 scale-50 opacity-0' : 'rotate-0 opacity-100'
          }`}
          style={{ transformOrigin: '12px 12px' }}
        >
          <path d='M9 3.4v5M15 3.4v5' />
          <rect x='5.6' y='8.4' width='12.8' height='6.8' rx='2' />
          <path d='M12 15.2v2.1c0 2 2.6 2 2.6 3.9' />
        </g>
      </svg>
    </button>
  );
}
