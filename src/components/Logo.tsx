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
  height = 40,
}) => {
  const textPrimary = variant === 'light' ? '#FFFFFF' : '#1B2D4F';
  const textSecondary = variant === 'light' ? '#A8C4D8' : '#2C436D';
  const arcColor = variant === 'light' ? '#A8C4D8' : '#1B2D4F';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        viewBox="0 0 400 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Crystal Skys Media logo"
        style={{ height: height, width: 'auto' }}
        className="shrink-0 transition-transform duration-300 hover:scale-105"
      >
        <g id="crystal-emblem">
          {/* Main Central Crystal Diamond Peak */}
          {/* Center Top Facet */}
          <polygon points="200,30 225,95 200,120 175,95" fill="#E8F0F7" />
          {/* Left Upper Facet */}
          <polygon points="200,30 175,95 130,115 160,55" fill="#A8C4D8" />
          {/* Right Upper Facet */}
          <polygon points="200,30 240,55 270,115 225,95" fill="#FFFFFF" />
          
          {/* Left Mid/Lower Facets */}
          <polygon points="175,95 200,120 160,180 130,115" fill="#4A6B8A" />
          <polygon points="130,115 160,180 100,170" fill="#253D6A" />
          <polygon points="160,180 200,120 200,200" fill="#1B2D4F" />

          {/* Right Mid/Lower Facets */}
          <polygon points="225,95 270,115 240,180 200,120" fill="#C5DCED" />
          <polygon points="270,115 300,170 240,180" fill="#7B9CB9" />
          <polygon points="200,120 240,180 200,200" fill="#2D4875" />

          {/* Sparkle Highlights on Central Gem */}
          <polygon points="195,35 200,30 202,40 197,42" fill="#FFFFFF" opacity="0.9" />
          <polygon points="225,95 250,70 245,85" fill="#FFFFFF" opacity="0.6" />

          {/* Left Flanking Small Crystal Mountain Peak */}
          <polygon points="110,135 145,155 125,190 85,175" fill="#3B597B" />
          <polygon points="110,135 85,175 65,160" fill="#213554" />
          <polygon points="145,155 125,190 160,180" fill="#1B2D4F" />

          {/* Right Flanking Small Crystal Mountain Peak */}
          <polygon points="290,135 335,160 315,175 255,155" fill="#88AECB" />
          <polygon points="290,135 255,155 240,180" fill="#587C9E" />
          <polygon points="315,175 335,160 270,185" fill="#2D4875" />

          {/* Base Curved Horizon Arc */}
          <path
            d="M 40 215 C 130 180, 270 180, 360 215"
            stroke={arcColor}
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Integrated Text Layout (if used inside SVG standalone) */}
        {layout !== 'icon' && (
          <g id="brand-text">
            {/* Crystal Skys */}
            <text
              x="200"
              y="265"
              textAnchor="middle"
              fill={textPrimary}
              fontFamily="Montserrat, sans-serif"
              fontWeight="800"
              fontSize="38"
              letterSpacing="-0.5"
            >
              Crystal Skys
            </text>
            {/* MEDIA */}
            <text
              x="200"
              y="295"
              textAnchor="middle"
              fill={textSecondary}
              fontFamily="Montserrat, sans-serif"
              fontWeight="600"
              fontSize="16"
              letterSpacing="10"
            >
              MEDIA
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
