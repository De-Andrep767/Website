import React, { useState } from 'react';
import { HeroSection } from '../components/HeroSection';
import { PositioningSection } from '../components/PositioningSection';
import { BookCallLink } from '../components/BookCallLink';
import {
  AGENCY_COMPARISON,
  CORE_SERVICES,
  CTA_PRIMARY_LABEL,
  CTA_SECONDARY_LABEL,
  INDUSTRY_NICHES,
  SERVICE_TRANSPARENCY_ITEMS,
  isPlaceholder,
} from '../data/agencyData';
import { PageType } from '../types';
import { Check, ArrowRight, Clock } from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (page: PageType) => void;
}

const NicheArtImage: React.FC<{ src: string; alt: string; label: string; tint: string }> = ({
  src,
  alt,
  label,
  tint,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="w-full h-full flex items-center justify-center p-6 text-center"
        style={{
          background: `linear-gradient(135deg, #E8F0F7 0%, ${tint} 100%)`,
        }}
      >
        <span className="font-heading font-semibold text-sm text-[#1B2D4F]">{label}</span>
      </div>
    );
  }

  const basePath = src.replace(/\.jpg$/i, '');

  return (
    <picture className="w-full h-full block">
      <source
        type="image/webp"
        srcSet={`${basePath}-640w.webp 640w, ${basePath}.webp 1200w`}
        sizes="(max-width: 640px) 94vw, (max-width: 1280px) 46vw, 580px"
      />
      <img
        src={src}
        alt={alt}
        width={1200}
        height={900}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
    </picture>
  );
};

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const visibleTransparencyItems = SERVICE_TRANSPARENCY_ITEMS.filter(
    (item) => !isPlaceholder(item.value)
  );

  return (
    <div className="flex flex-col">
      {/* Dusk Hero with light text */}
      <HeroSection
        timeOfDay="dusk"
        eyebrow="Services"
        title="YouTube and TikTok partnerships, handled end to end"
        subtitle="Creator research, manual vetting, outreach, negotiation and campaign management for lifestyle, travel, beauty and fashion brands."
        note="Direct founder involvement throughout"
      >
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="cta-button-rose"
        >
          <span>{CTA_PRIMARY_LABEL}</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="cta-button-ghost-light"
        >
          <span>{CTA_SECONDARY_LABEL}</span>
        </button>
      </HeroSection>

      <div className="max-w-7xl w-full mx-auto px-5 sm:px-6 lg:px-10 py-16 sm:py-24 space-y-24">
        {/* Core Services */}
        <section className="space-y-8" aria-labelledby="core-services-heading">
          <div className="border-b border-[#4A6B8A]/18 pb-5 space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#3B5875]">
              Scope of work
            </p>
            <h2
              id="core-services-heading"
              className="font-heading font-bold text-2xl sm:text-3xl text-[#1B2D4F]"
            >
              Four parts of every campaign
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORE_SERVICES.map((service, idx) => {
              const isNavy = idx === 0;
              return (
                <div
                  key={service.id}
                  className={`${
                    isNavy ? 'surface-card-navy' : 'surface-card'
                  } flex flex-col gap-4`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={isNavy ? 'text-[#E2BCC6] font-semibold' : 'text-[#3B5875] font-semibold'}>
                      Step {service.number}
                    </span>
                    <span className={isNavy ? 'text-[#C5DCED]' : 'text-[#3B5875]'}>
                      {service.platforms.join(' · ')}
                    </span>
                  </div>

                  <h3
                    className={`font-heading font-bold text-2xl ${
                      isNavy ? 'text-white' : 'text-[#1B2D4F]'
                    }`}
                  >
                    {service.title}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed ${
                      isNavy ? 'text-[#E8F0F7]/92' : 'text-[#283E5E]'
                    }`}
                  >
                    {service.fullDesc}
                  </p>

                  <ul className="pt-2 space-y-2.5">
                    {service.keyDeliverables.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            isNavy ? 'text-[#D4A5B0]' : 'text-[#3B5875]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={isNavy ? 'text-[#E8F0F7]' : 'text-[#1B2D4F]'}>
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Shown once instead of repeated on each step */}
          <p className="text-center text-sm font-medium text-[#1B2D4F] bg-white border border-[#4A6B8A]/18 rounded-lg py-3.5 px-5">
            Every campaign runs on one principle: <strong>Clear flat fee · Visible creator quotes</strong>
          </p>
        </section>

        {/* Fees & Timelines (hidden when all values are still placeholders) */}
        {visibleTransparencyItems.length > 0 && (
          <section className="space-y-8" aria-labelledby="fees-timelines-heading">
            <div className="border-b border-[#4A6B8A]/18 pb-5 space-y-2">
              <p className="text-xs font-semibold tracking-wider text-[#3B5875]">
                Fees & timing
              </p>
              <h2
                id="fees-timelines-heading"
                className="font-heading font-bold text-2xl sm:text-3xl text-[#1B2D4F]"
              >
                Pricing and typical timelines
              </h2>
              <p className="text-sm sm:text-base text-[#283E5E] max-w-2xl">
                Clear ranges and scheduling expectations before you request a shortlist.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {visibleTransparencyItems.map((item) => (
                <div
                  key={item.label}
                  className="bg-white rounded-xl border border-[#4A6B8A]/20 p-6 flex flex-col gap-3"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#3B5875]">
                    <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </div>
                  <p className="font-heading font-bold text-lg text-[#1B2D4F] bg-[#E8F0F7] px-3 py-2 rounded-md inline-block self-start">
                    {item.value}
                  </p>
                  <p className="text-sm text-[#283E5E] leading-relaxed">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Positioning, Markets & Channel Scope */}
        <PositioningSection showScopeMatrix />

        {/* Categories with generated abstract glass & still-life art */}
        <section className="space-y-10" aria-labelledby="categories-heading">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#3B5875]">
              Categories
            </p>
            <h2
              id="categories-heading"
              className="font-heading font-bold text-2xl sm:text-3xl text-[#1B2D4F]"
            >
              Categories we specialize in
            </h2>
            <p className="text-sm sm:text-base text-[#283E5E]">
              We stay focused on four visual, high-consideration categories where creator credibility shapes buying decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {INDUSTRY_NICHES.map((niche) => {
              const nicheAlt: Record<string, string> = {
                travel:
                  'Aerial sunset view of luxury overwater resort villas with a private plunge pool above turquoise ocean water',
                beauty:
                  'Editorial close-up of a woman applying white skincare moisturizer cream to her cheek in soft natural light',
                fashion:
                  'Editorial portrait of a fashion model wearing a structured beige trench coat with wind-swept hair',
                lifestyle:
                  'Woman enjoying morning coffee with a magazine at a warm sunlit outdoor cafe table',
              };
              return (
                <article
                  key={niche.id}
                  className="bg-white rounded-xl border border-[#4A6B8A]/16 overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8F0F7]">
                    <NicheArtImage
                      src={niche.image}
                      alt={nicheAlt[niche.id] || niche.name}
                      label={niche.name}
                      tint={niche.accentColor}
                    />
                  </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-heading font-bold text-xl text-[#1B2D4F]">
                        {niche.name}
                      </h3>
                      <span className="text-xs font-medium text-[#3B5875]">
                        {niche.focusPlatform}
                      </span>
                    </div>
                    <p className="text-sm text-[#283E5E] leading-relaxed">
                      {niche.description}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#4A6B8A]/14 text-xs text-[#283E5E] space-y-1">
                    <p className="font-semibold text-[#1B2D4F]">Sample formats</p>
                    <p>{niche.sampleFormats.join(' · ')}</p>
                  </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Fair Comparison Table */}
        <section className="bg-white rounded-xl p-6 sm:p-10 border border-[#4A6B8A]/18 space-y-6" aria-labelledby="compare-heading">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#3B5875]">
              Working style
            </p>
            <h2
              id="compare-heading"
              className="font-heading font-bold text-2xl sm:text-3xl text-[#1B2D4F]"
            >
              How a small founder-led studio compares
            </h2>
            <p className="text-sm text-[#283E5E] max-w-2xl">
              Larger agencies have genuine strengths for big, multi-channel programs. Here is how our setup differs so you can pick the right model for your brand.
            </p>
          </div>

          <div className="overflow-x-auto -mx-2 px-2">
            <table className="w-full min-w-[540px] text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#1B2D4F] text-white font-heading font-semibold text-xs">
                  <th scope="col" className="p-4 rounded-tl-lg">Area</th>
                  <th scope="col" className="p-4 text-[#E8C5CE]">Crystal Skys Media</th>
                  <th scope="col" className="p-4 text-[#C5DCED] rounded-tr-lg">Typical larger agency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#4A6B8A]/15 text-[#1B2D4F]">
                {AGENCY_COMPARISON.map((row) => (
                  <tr key={row.feature}>
                    <th scope="row" className="p-4 font-semibold align-top">{row.feature}</th>
                    <td className="p-4 bg-[#E8F0F7]/55 text-[#1B2D4F] align-top">
                      {row.crystalSkys}
                    </td>
                    <td className="p-4 text-[#283E5E] align-top">{row.traditional}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#1B2D4F] text-white rounded-xl p-8 sm:p-12 text-center space-y-5">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white">
            See five creators before you decide
          </h2>
          <p className="text-sm sm:text-base text-[#C5DCED] max-w-md mx-auto leading-relaxed">
            Share your product and goals and we will put together a tailored, no-obligation 5-creator shortlist for your brand.
          </p>
          <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="cta-button-rose w-full sm:w-auto"
            >
              <span>{CTA_PRIMARY_LABEL}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
            <BookCallLink variant="dark-bg" className="w-full sm:w-auto" />
          </div>
        </section>
      </div>
    </div>
  );
};
