import React, { useMemo } from 'react';

interface StarBackgroundProps {
  density?: number;
  timeOfDay?: 'dawn' | 'daylight' | 'dusk' | 'night';
  className?: string;
}

export const StarBackground: React.FC<StarBackgroundProps> = ({
  density = 42,
  timeOfDay = 'dawn',
  className = 'absolute inset-0',
}) => {
  const isDarkSky = timeOfDay === 'dusk' || timeOfDay === 'night';

  const stars = useMemo(() => {
    const list = [];
    for (let i = 0; i < density; i++) {
      const x = ((i * 37 + 17) % 98) + 1;
      const y = ((i * 59 + 13) % 88) + 2;
      const size = i % 5 === 0 ? 2.8 : i % 3 === 0 ? 2 : 1.3;
      const opacity = isDarkSky
        ? 0.3 + ((i * 13) % 60) / 100
        : 0.35 + ((i * 13) % 50) / 100;
      const duration = 3 + ((i * 7) % 40) / 10;
      const delay = ((i * 11) % 30) / 10;

      list.push({ id: i, x, y, size, opacity, duration, delay });
    }
    return list;
  }, [density, isDarkSky]);

  const gradientClass = {
    dawn: 'gradient-dawn',
    daylight: 'gradient-daylight',
    dusk: 'gradient-dusk',
    night: 'gradient-night',
  }[timeOfDay];

  const bottomFadeClass = isDarkSky
    ? 'from-[#1B2D4F]/70 via-[#1B2D4F]/20 to-transparent'
    : 'from-[#E8F0F7] via-[#E8F0F7]/45 to-transparent';

  return (
    <div
      aria-hidden="true"
      className={`overflow-hidden pointer-events-none ${gradientClass} ${className}`}
    >
      {/* Subtle twinkling star layer */}
      <div className="absolute inset-0">
        {stars.map((star) => (
          <span
            key={star.id}
            className="absolute block rounded-full bg-white animate-twinkle"
            style={
              {
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: star.opacity,
                '--twinkle-duration': `${star.duration}s`,
                '--twinkle-delay': `${star.delay}s`,
                boxShadow:
                  star.size > 2.2
                    ? isDarkSky
                      ? '0 0 8px 1px rgba(255, 255, 255, 0.7)'
                      : '0 0 6px 1px rgba(255, 255, 255, 0.85)'
                    : 'none',
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Soft atmospheric horizon glow */}
      {isDarkSky ? (
        <div
          className="absolute inset-x-0 bottom-0 h-44 opacity-30"
          style={{
            background:
              'radial-gradient(ellipse 70% 100% at 50% 100%, rgba(184, 165, 200, 0.55) 0%, transparent 70%)',
          }}
        />
      ) : (
        <div
          className="absolute inset-x-0 bottom-0 h-48 opacity-65"
          style={{
            background:
              'radial-gradient(ellipse 75% 100% at 50% 100%, rgba(255, 255, 255, 0.7) 0%, transparent 72%)',
          }}
        />
      )}

      {/* Soft bottom transition */}
      <div className={`absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t ${bottomFadeClass}`} />
    </div>
  );
};
