import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'navy' | 'light' | 'color';
  layout?: 'full' | 'icon' | 'stacked';
  height?: number | string;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  variant = 'navy',
  layout = 'full',
  height = 44,
}) => {
  const isIcon = layout === 'icon';
  const isLight = variant === 'light';

  const baseName = isIcon ? 'logo-mark' : isLight ? 'logo-light' : 'logo';
  const width = isIcon ? 250 : 348;
  const intrinsicHeight = isIcon ? 126 : 203;

  return (
    <span className={`inline-flex items-center select-none shrink-0 ${className}`}>
      <picture className="inline-flex items-center">
        <source type="image/webp" srcSet={`/images/${baseName}.webp`} />
        <img
          src={`/images/${baseName}.png`}
          alt="Crystal Skys Media"
          width={width}
          height={intrinsicHeight}
          decoding="async"
          style={{ height, width: 'auto' }}
          className="block shrink-0 object-contain transition-transform duration-300 hover:scale-[1.03]"
        />
      </picture>
    </span>
  );
};
