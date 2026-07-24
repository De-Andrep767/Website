import React from 'react';
import { StarBackground } from './StarBackground';
import { Logo } from './Logo';
import { ArrowUpRight } from 'lucide-react';

interface HeroSectionProps {
  timeOfDay: 'dawn' | 'daylight' | 'dusk' | 'night';
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
  badgeText?: string;
  showLogoEmblem?: boolean;
  children?: React.ReactNode;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  timeOfDay,
  eyebrow,
  title,
  subtitle,
  badgeText,
  showLogoEmblem = false,
  children,
}) => {
  return (
    <section className="relative min-h-[88vh] pt-32 pb-20 flex items-center justify-center text-center overflow-hidden">
      {/* Background with sky gradient & subtle twinkling stars */}
      <StarBackground
        timeOfDay={timeOfDay}
        density={timeOfDay === 'night' ? 60 : 40}
        className="absolute inset-0 z-0"
      />

      <div className="max-w-5xl mx-auto px-6 lg:px-10 relative z-10 flex flex-col items-center">
        {/* Optional Logo Emblem Accent */}
        {showLogoEmblem && (
          <div className="mb-4">
            <Logo height={56} layout="icon" />
          </div>
        )}

        {/* Eyebrow tag matching template section-title */}
        <p className="section-title text-xs font-bold uppercase tracking-[3px] text-[#4A6B8A] mb-4">
          {eyebrow}
        </p>

        {/* Hero Headline in Montserrat 800 uppercase */}
        <h1 className="font-heading font-extrabold text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-[#1B2D4F] uppercase mb-6 max-w-4xl">
          {title}
        </h1>

        {/* Subtitle in Inter */}
        <p className="font-sans text-base sm:text-lg md:text-xl text-[#4A6B8A] max-w-2xl leading-relaxed mb-8 font-normal">
          {subtitle}
        </p>

        {/* Badge note */}
        {badgeText && (
          <div className="mb-8 px-4 py-2 rounded-md bg-white/60 backdrop-blur-md border border-[#4A6B8A]/20 text-xs text-[#1B2D4F] font-medium tracking-wide">
            {badgeText}
          </div>
        )}

        {/* Action children */}
        {children && <div className="w-full flex justify-center">{children}</div>}
      </div>
    </section>
  );
};
