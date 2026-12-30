import React, { useEffect, useMemo, useState } from 'react';

interface StarBackgroundProps {
  density?: number;
  timeOfDay?: 'dawn' | 'daylight' | 'dusk' | 'night';
  variant?: 'hero' | 'page' | 'footer';
  className?: string;
}

const FOUR_POINT_STAR_PATH =
  'M12 0 L14.4 9.6 L24 12 L14.4 14.4 L12 24 L9.6 14.4 L0 12 L9.6 9.6 Z';

function seededUnit(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

const StarBackgroundInner: React.FC<StarBackgroundProps> = ({
  density = 46,
  timeOfDay = 'dawn',
  variant = 'hero',
  className = 'absolute inset-0',
}) => {
  const [isCompactScreen, setIsCompactScreen] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(max-width: 640px)');
    setIsCompactScreen(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setIsCompactScreen(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const effectiveDensity = isCompactScreen
    ? Math.max(12, Math.round(density * 0.55))
    : density;

  const isDarkSky =
    variant === 'footer' || timeOfDay === 'dusk' || timeOfDay === 'night';

  const stars = useMemo(() => {
    const list = [];
    for (let i = 0; i < effectiveDensity; i++) {
      // Distribute organically across the full height (1% to 99%)
      const x = 2 + seededUnit(i * 3 + 1) * 96;
      const y = 1.5 + seededUnit(i * 3 + 2) * 97;
      const rSize = seededUnit(i * 5 + 3);
      const size =
        variant === 'page'
          ? rSize > 0.86
            ? 18
            : rSize > 0.58
            ? 13
            : rSize > 0.28
            ? 9.5
            : 7
          : rSize > 0.85
          ? 19
          : rSize > 0.55
          ? 13.5
          : rSize > 0.25
          ? 9.5
          : 7;

      // Fluid, slow, organically staggered fade cycles with negative delay so stars are already mid-fade on load
      const duration = 4.6 + seededUnit(i * 7 + 4) * 5.2;
      const delay = -(seededUnit(i * 11 + 5) * duration);
      const color = isDarkSky
        ? i % 5 === 0
          ? '#E8F0F7'
          : i % 9 === 0
          ? '#F3E5E9'
          : '#FFFFFF'
        : i % 7 === 0
        ? '#F6FAFD'
        : '#FFFFFF';

      const maxOpacity = isDarkSky
        ? 0.78 + seededUnit(i * 13 + 6) * 0.22
        : variant === 'page'
        ? 0.72 + seededUnit(i * 13 + 6) * 0.24
        : 0.78 + seededUnit(i * 13 + 6) * 0.22;

      const minOpacity = isDarkSky ? 0.08 : variant === 'page' ? 0.06 : 0.1;

      list.push({ id: i, x, y, size, duration, delay, color, maxOpacity, minOpacity });
    }
    return list;
  }, [effectiveDensity, isDarkSky, variant]);

  const gradientClass =
    variant === 'hero'
      ? {
          dawn: 'gradient-dawn',
          daylight: 'gradient-daylight',
          dusk: 'gradient-dusk',
          night: 'gradient-night',
        }[timeOfDay]
      : '';

  const bottomFadeClass = isDarkSky
    ? 'from-[#1B2D4F]/65 via-[#1B2D4F]/15 to-transparent'
    : 'from-[#E8F0F7] via-[#E8F0F7]/30 to-transparent';

  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden pointer-events-none ${gradientClass} ${className}`}
    >
      {/* Fluidly fading 4-point star field using compositor-only transform/opacity (no per-frame drop-shadow filters) */}
      <div className="absolute inset-0">
        {stars.map((star) => {
          const glowSize = star.size >= 13 ? star.size * 2.1 : star.size * 1.9;
          return (
            <span
              key={star.id}
              className="absolute animate-star-fluid inline-flex items-center justify-center"
              style={
                {
                  left: `${star.x.toFixed(2)}%`,
                  top: `${star.y.toFixed(2)}%`,
                  width: `${glowSize.toFixed(1)}px`,
                  height: `${glowSize.toFixed(1)}px`,
                  '--star-duration': `${star.duration.toFixed(2)}s`,
                  '--star-delay': `${star.delay.toFixed(2)}s`,
                  '--star-min-opacity': star.minOpacity.toFixed(2),
                  '--star-max-opacity': star.maxOpacity.toFixed(2),
                  background: isDarkSky
                    ? 'radial-gradient(circle, rgba(255,255,255,0.42) 0%, rgba(232,240,247,0.14) 42%, transparent 70%)'
                    : 'radial-gradient(circle, rgba(255,255,255,0.68) 0%, rgba(74,107,138,0.14) 40%, transparent 68%)',
                  borderRadius: '9999px',
                } as React.CSSProperties
              }
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                width={star.size}
                height={star.size}
              >
                <path d={FOUR_POINT_STAR_PATH} fill={star.color} />
              </svg>
            </span>
          );
        })}
      </div>

      {/* Hero-only atmospheric glow & gentle blend */}
      {variant === 'hero' && (
        <>
          {isDarkSky ? (
            <div
              className="absolute inset-x-0 bottom-0 h-44 opacity-28"
              style={{
                background:
                  'radial-gradient(ellipse 70% 100% at 50% 100%, rgba(184, 165, 200, 0.55) 0%, transparent 70%)',
              }}
            />
          ) : (
            <div
              className="absolute inset-x-0 bottom-0 h-44 opacity-50"
              style={{
                background:
                  'radial-gradient(ellipse 75% 100% at 50% 100%, rgba(255, 255, 255, 0.65) 0%, transparent 72%)',
              }}
            />
          )}
          <div className={`absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t ${bottomFadeClass}`} />
        </>
      )}
    </div>
  );
};

export const StarBackground = React.memo(StarBackgroundInner);
