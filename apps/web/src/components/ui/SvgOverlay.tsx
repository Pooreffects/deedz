'use client';

import { HTMLAttributes, useMemo } from 'react';

interface SvgOverlayProps extends HTMLAttributes<HTMLDivElement> {
  svg: string;
  position?: 'fixed' | 'absolute';
  animation?: string;
  backgroundSize?: string;
  opacity?: number;
  zIndex?: number;
  className?: string;
}

export function SvgOverlay({
  svg,
  position = 'absolute',
  animation = 'organic-float 30s ease-in-out infinite alternate',
  backgroundSize = '800px 800px',
  opacity = 0.4,
  zIndex = 1,
  className = '',
  style,
  ...rest
}: SvgOverlayProps) {
  // Encode SVG to a data URL once
  const dataUrl = useMemo(() => {
    const encoded = encodeURIComponent(svg)
      .replace(/'/g, '%27')
      .replace(/"/g, '%22');
    return `data:image/svg+xml,${encoded}`;
  }, [svg]);

  const positionStyles: React.CSSProperties = {
    position,
    inset: 0,
    pointerEvents: 'none',
    zIndex,
    ...style,
  };

  return (
    <div className={className} style={positionStyles} {...rest}>
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundImage: `url("${dataUrl}")`,
          backgroundRepeat: 'repeat',
          backgroundSize,
          opacity,
          animation,
          filter: 'blur(0.5px)',
        }}
      />
    </div>
  );
}
