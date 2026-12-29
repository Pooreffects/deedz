/**
 * DEEDZ lettermark (Direction A, framed): rounded-square frame with the
 * custom E/Z hybrid glyph — an E spine and bars crossed by a detached
 * Z diagonal. Stroke geometry on a 64 grid; colour comes from currentColor
 * (theme-aware Mineral Blue via text-brand at call sites). The inset outline
 * used in the favicon tile is omitted here: at navbar size (28px) it would
 * render sub-pixel. See DESIGN.md §3.3 (Identity).
 */
export function LogoMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox='0 0 64 64'
      className={className}
      fill='none'
      stroke='currentColor'
      aria-hidden='true'
      focusable='false'
    >
      <rect x='6' y='6' width='52' height='52' rx='11' strokeWidth='3' />
      <path
        d='M42 20H19V44H42 M19 32H36 M41 24L29 40'
        strokeWidth='6.5'
        strokeLinecap='square'
        strokeLinejoin='miter'
      />
    </svg>
  );
}
