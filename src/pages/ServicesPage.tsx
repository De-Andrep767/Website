import React, { useState } from 'react';
import { HeroSection } from '../components/HeroSection';
import {
  AGENCY_COMPARISON,
  CORE_SERVICES,
  CTA_PRIMARY_LABEL,
  CTA_SECONDARY_LABEL,
  INDUSTRY_NICHES,
} from '../data/agencyData';
import { PageType } from '../types';
import { Check, ArrowRight } from 'lucide-react';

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

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover"
    />
  );
};

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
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
          <ArrowRight className="w-4 h-4 shrink-0" />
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
        <section className="space-y-10" aria-labelledby="core-services-heading">
          <div className="border-b border-[#4A6B8A]/18 pb-5 space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#4A6B8A]">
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
                  } flex flex-col justify-between gap-6`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className={isNavy ? 'text-[#D4A5B0] font-semibold' : 'text-[#4A6B8A] font-semibold'}>
                        Step {service.number}
                      </span>
                      <span className={isNavy ? 'text-[#C5DCED]' : 'text-[#4A6B8A]'}>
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
                        isNavy ? 'text-[#E8F0F7]/90' : 'text-[#283E5E]'
                      }`}
                    >
                      {service.fullDesc}
                    </p>

                    <ul className="pt-2 space-y-2.5">
                      {service.keyDeliverables.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 text-sm">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-1 ${
                              isNavy ? 'text-[#D4A5B0]' : 'text-[#4A6B8A]'
                            }`}
                          />
                          <span className={isNavy ? 'text-[#E8F0F7]' : 'text-[#1B2D4F]'}>
                            {bullet}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`pt-4 border-t text-xs ${
                      isNavy
                        ? 'border-white/15 text-[#A8C4D8]'
                        : 'border-[#4A6B8A]/14 text-[#4A6B8A]'
                    }`}
                  >
                    Clear flat fee · Visible creator quotes
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Categories with generated abstract glass & still-life art */}
        <section className="space-y-10" aria-labelledby="categories-heading">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#4A6B8A]">
              Categories
            </p>
            <h2
              id="categories-heading"
              className="font-heading font-bold text-2xl sm:text-3xl text-[#1B2D4F]"
            >
              Who we work with
            </h2>
            <p className="text-sm sm:text-base text-[#283E5E]">
              We stay focused on four visual, high-consideration categories where creator credibility shapes buying decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {INDUSTRY_NICHES.map((niche) => (
              <article
                key={niche.id}
                className="bg-white rounded-xl border border-[#4A6B8A]/16 overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8F0F7]">
                  <NicheArtImage
                    src={niche.image}
                    alt={`Abstract glass still life representing ${niche.name}`}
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
                      <span className="text-xs text-[#4A6B8A]">
                        {niche.focusPlatform}
                      </span>
                    </div>
                    <p className="text-sm text-[#283E5E] leading-relaxed">
                      {niche.description}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#4A6B8A]/14 text-xs text-[#4A6B8A] space-y-1">
                    <p className="font-semibold text-[#1B2D4F]">Sample formats</p>
                    <p>{niche.sampleFormats.join(' · ')}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Comparison Table */}
        <section className="bg-white rounded-xl p-6 sm:p-10 border border-[#4A6B8A]/18 space-y-6" aria-labelledby="compare-heading">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#4A6B8A]">
              Working style
            </p>
            <h2
              id="compare-heading"
              className="font-heading font-bold text-2xl sm:text-3xl text-[#1B2D4F]"
            >
              How a small founder-led studio compares
            </h2>
          </div>

          <div className="overflow-x-auto -mx-2 px-2">
            <table className="w-full min-w-[540px] text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#1B2D4F] text-white font-heading font-semibold text-xs">
                  <th className="p-4 rounded-tl-lg">Area</th>
                  <th className="p-4 text-[#D4A5B0]">Crystal Skys Media</th>
                  <th className="p-4 text-[#C5DCED] rounded-tr-lg">Typical larger agency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#4A6B8A]/15 text-[#1B2D4F]">
                {AGENCY_COMPARISON.map((row) => (
                  <tr key={row.feature}>
                    <td className="p-4 font-semibold align-top">{row.feature}</td>
                    <td className="p-4 bg-[#E8F0F7]/55 text-[#1B2D4F] align-top">
                      {row.crystalSkys}
                    </td>
                    <td className="p-4 text-[#4A6B8A] align-top">{row.traditional}</td>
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
            Share your product and goals and we will put together a tailored 5-creator shortlist for your brand.
          </p>
          <div className="pt-1">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="cta-button-rose"
            >
              <span>{CTA_PRIMARY_LABEL}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
