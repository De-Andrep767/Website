import React, { useMemo } from 'react';

interface StarBackgroundProps {
  density?: number;
  timeOfDay?: 'dawn' | 'daylight' | 'dusk' | 'night';
  showHorizonGlow?: boolean;
  className?: string;
}

export const StarBackground: React.FC<StarBackgroundProps> = ({
  density = 40,
  timeOfDay = 'dawn',
  showHorizonGlow = true,
  className = '',
}) => {
  const stars = useMemo(() => {
    const list = [];
    for (let i = 0; i < density; i++) {
      const x = Math.floor(((i * 37 + 17) % 100) * 10) / 10;
      const y = Math.floor(((i * 59 + 23) % 90) * 10) / 10;
      const size = (i % 3 === 0) ? 2.5 : (i % 2 === 0 ? 1.8 : 1.2);
      const opacity = 0.25 + ((i * 13) % 65) / 100;
      const duration = 2.5 + ((i * 7) % 40) / 10;
      const delay = ((i * 11) % 30) / 10;

      list.push({ id: i, x, y, size, opacity, duration, delay });
    }
    return list;
  }, [density]);

  const gradientClass = {
    dawn: 'gradient-dawn',
    daylight: 'gradient-daylight',
    dusk: 'gradient-dusk',
    night: 'gradient-night',
  }[timeOfDay];

  return (
    <div className={`relative overflow-hidden ${gradientClass} ${className}`}>
      {/* Star texture */}
      <div className="absolute inset-0 pointer-events-none">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white animate-twinkle"
            style={
              {
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: star.opacity,
                '--twinkle-duration': `${star.duration}s`,
                '--twinkle-delay': `${star.delay}s`,
                boxShadow: star.size > 2 ? '0 0 8px 1px rgba(255, 255, 255, 0.7)' : 'none',
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Soft Bottom Transition */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#E8F0F7] via-[#E8F0F7]/40 to-transparent pointer-events-none" />
    </div>
  );
};
