import React from 'react';
import { StarBackground } from './StarBackground';

interface HeroSectionProps {
  timeOfDay: 'dawn' | 'daylight' | 'dusk' | 'night';
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
  note?: string;
  children?: React.ReactNode;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  timeOfDay,
  eyebrow,
  title,
  subtitle,
  note,
  children,
}) => {
  const isDarkSky = timeOfDay === 'dusk' || timeOfDay === 'night';

  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 flex items-center justify-center overflow-hidden min-h-[54vh]">
      <StarBackground
        timeOfDay={timeOfDay}
        density={isDarkSky ? 64 : 40}
        className="absolute inset-0 z-0"
      />

      <div className="max-w-4xl mx-auto px-5 sm:px-8 relative z-10 flex flex-col items-center text-center">
        <p
          className={`text-xs font-semibold tracking-wider mb-3 ${
            isDarkSky ? 'text-[#C5DCED]' : 'text-[#263C5B]'
          }`}
        >
          {eyebrow}
        </p>

        <h1
          className={`font-heading font-extrabold text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.08] tracking-tight mb-5 max-w-3xl ${
            isDarkSky ? 'text-white' : 'text-[#1B2D4F]'
          }`}
        >
          {title}
        </h1>

        <p
          className={`font-sans text-base sm:text-lg max-w-2xl leading-relaxed mb-6 ${
            isDarkSky ? 'text-[#E8F0F7]/92' : 'text-[#243957]'
          }`}
        >
          {subtitle}
        </p>

        {note && (
          <p
            className={`text-xs sm:text-sm font-medium mb-7 ${
              isDarkSky ? 'text-[#E8C5CE]' : 'text-[#263C5B]'
            }`}
          >
            {note}
          </p>
        )}

        {children && <div className="w-full flex flex-wrap justify-center gap-3">{children}</div>}
      </div>
    </section>
  );
};
