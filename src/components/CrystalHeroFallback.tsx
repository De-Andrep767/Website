import React from 'react';

export const CrystalHeroFallback: React.FC<{ alt?: string }> = ({
  alt = 'Faceted crystal glass formation in dawn light',
}) => (
  <div className="relative w-full h-full flex items-center justify-center rounded-2xl overflow-hidden bg-gradient-to-br from-[#E8F0F7] via-[#D9DFEE] to-[#C8B9D6]">
    <img
      src="./images/hero-fallback.jpg"
      alt={alt}
      referrerPolicy="no-referrer"
      className="w-full h-full object-cover"
    />
  </div>
);
