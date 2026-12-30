import React from 'react';

export const CrystalHeroFallback: React.FC<{ alt?: string }> = ({
  alt = 'Faceted crystal glass formation in dawn light',
}) => (
  <div className="relative w-full h-full flex items-center justify-center rounded-2xl overflow-hidden bg-gradient-to-br from-[#E8F0F7] via-[#D9DFEE] to-[#C8B9D6]">
    <picture className="w-full h-full block">
      <source
        type="image/webp"
        srcSet="/images/hero-fallback-512w.webp 512w, /images/hero-fallback.webp 1024w"
        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 440px, 520px"
      />
      <img
        src="/images/hero-fallback.jpg"
        alt={alt}
        width={1024}
        height={1024}
        loading="eager"
        decoding="async"
        fetchPriority="high"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover"
      />
    </picture>
  </div>
);
