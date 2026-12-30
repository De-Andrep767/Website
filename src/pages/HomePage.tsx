import React, { Suspense, useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { StarBackground } from '../components/StarBackground';
import { CrystalHeroFallback } from '../components/CrystalHeroFallback';
import { SampleShortlistSection } from '../components/SampleShortlistSection';
import { CampaignEstimator } from '../components/CampaignEstimator';
import { FounderSection } from '../components/FounderSection';
import { PositioningSection } from '../components/PositioningSection';
import { BookCallLink } from '../components/BookCallLink';
import {
  AGENCY_PILLARS,
  CORE_SERVICES,
  CTA_PRIMARY_LABEL,
  CTA_SECONDARY_LABEL,
  HOW_WE_WORK_STEPS,
  INDUSTRY_NICHES,
} from '../data/agencyData';
import { NicheId, PageType, PresetStrategy } from '../types';

const LazyCrystalHeroScene = React.lazy(() => import('../components/CrystalHeroScene'));

interface HomePageProps {
  onNavigate: (page: PageType) => void;
  onPresetContact: (data: PresetStrategy) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onPresetContact }) => {
  const [selectedNiche, setSelectedNiche] = useState<NicheId>('travel');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [shouldLoad3D, setShouldLoad3D] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Defer WebGL crystal bundle & shader setup until after first paint so hero LCP paints immediately
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isMobile = window.innerWidth <= 640;
    let timeoutId: number | undefined;
    let idleId: number | undefined;
    let cancelled = false;

    const trigger = () => {
      if (!cancelled) setShouldLoad3D(true);
    };

    const rafId = window.requestAnimationFrame(() => {
      const win = window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      if (typeof win.requestIdleCallback === 'function') {
        idleId = win.requestIdleCallback(trigger, { timeout: isMobile ? 600 : 250 });
      } else {
        timeoutId = window.setTimeout(trigger, isMobile ? 450 : 180);
      }
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      const win = window as Window & { cancelIdleCallback?: (id: number) => void };
      if (idleId !== undefined && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleId);
      }
    };
  }, []);

  const activeNiche = useMemo(
    () => INDUSTRY_NICHES.find((n) => n.id === selectedNiche) || INDUSTRY_NICHES[0],
    [selectedNiche]
  );

  const scrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex flex-col">
      {/* Dawn Sky Hero: headline left, 3D faceted crystal right (stacked cleanly on mobile so text is never obscured) */}
      <section className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 overflow-hidden">
        <StarBackground
          timeOfDay="dawn"
          density={46}
          className="absolute inset-0 z-0"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left column: Headline, subheading, primary & secondary CTAs */}
            <div className="lg:col-span-6 space-y-6 text-left relative z-20">
              <p className="text-xs font-semibold tracking-wider text-[#263C5B]">
                YouTube & TikTok creator partnerships
              </p>

              <h1 className="font-heading font-extrabold text-[clamp(2.15rem,4.4vw,3.6rem)] leading-[1.06] tracking-tight text-[#1B2D4F]">
                Find the creators your customers believe
              </h1>

              <p className="font-sans text-base sm:text-lg text-[#243957] leading-relaxed max-w-xl">
                We research, vet and manage YouTube and TikTok partnerships for lifestyle, travel, beauty and fashion brands. You work directly with the founder.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="cta-button w-full sm:w-auto"
                >
                  <span>{CTA_PRIMARY_LABEL}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={scrollToHowItWorks}
                  className="cta-button-secondary w-full sm:w-auto"
                >
                  <span>{CTA_SECONDARY_LABEL}</span>
                </button>
              </div>
            </div>

            {/* Right column: Interactive 3D crystal + keyboard facet buttons + niche details */}
            <div className="lg:col-span-6 space-y-4 relative z-10">
              <div className="w-full max-w-[520px] mx-auto lg:ml-auto lg:mr-0">
                {shouldLoad3D ? (
                  <Suspense
                    fallback={
                      <div className="w-full aspect-square max-w-[440px] mx-auto rounded-2xl overflow-hidden">
                        <CrystalHeroFallback />
                      </div>
                    }
                  >
                    <LazyCrystalHeroScene
                      selectedNiche={selectedNiche}
                      onSelectNiche={setSelectedNiche}
                      reducedMotion={reducedMotion}
                    />
                  </Suspense>
                ) : (
                  <div className="w-full aspect-square max-w-[440px] mx-auto rounded-2xl overflow-hidden">
                    <CrystalHeroFallback />
                  </div>
                )}
              </div>

              {/* Keyboard-accessible facet selector buttons */}
              <div
                className="flex flex-wrap items-center justify-center lg:justify-end gap-2"
                role="group"
                aria-label="Choose a category facet"
              >
                {INDUSTRY_NICHES.map((niche) => {
                  const isActive = niche.id === selectedNiche;
                  return (
                    <button
                      key={niche.id}
                      type="button"
                      onClick={() => setSelectedNiche(niche.id)}
                      aria-pressed={isActive}
                      className={`px-3.5 py-2 rounded-md text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap min-h-[40px] ${
                        isActive
                          ? 'bg-[#1B2D4F] text-white border-[#1B2D4F]'
                          : 'bg-white/90 text-[#1B2D4F] border-[#4A6B8A]/30 hover:bg-white hover:border-[#1B2D4F]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="inline-block w-2 h-2 rounded-full mr-2 align-middle"
                        style={{ backgroundColor: isActive ? niche.accentColor : niche.tintColor }}
                      />
                      {niche.shortLabel}
                    </button>
                  );
                })}
              </div>

              {/* Selected niche panel from agencyData.ts */}
              <div
                className="rounded-xl bg-white/92 border border-[#4A6B8A]/22 p-5 sm:p-6 shadow-sm space-y-3"
                aria-live="polite"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-heading font-bold text-base sm:text-lg text-[#1B2D4F]">
                    {activeNiche.name}
                  </h2>
                  <span className="text-xs font-medium text-[#3B5875]">
                    {activeNiche.focusPlatform}
                  </span>
                </div>
                <p className="text-sm text-[#283E5E] leading-relaxed">
                  {activeNiche.description}
                </p>
                <div className="pt-2 border-t border-[#4A6B8A]/14 space-y-1.5">
                  <p className="text-xs font-semibold text-[#3B5875]">
                    Typical content formats
                  </p>
                  <p className="text-xs sm:text-sm text-[#1B2D4F]">
                    {activeNiche.sampleFormats.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <div className="max-w-7xl w-full mx-auto px-5 sm:px-6 lg:px-10 py-16 sm:py-24 space-y-24 sm:space-y-28">
        {/* What We Do */}
        <section className="space-y-10" aria-labelledby="services-overview-heading">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#4A6B8A]/18 pb-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wider text-[#3B5875]">
                Services
              </p>
              <h2
                id="services-overview-heading"
                className="font-heading font-bold text-2xl sm:text-3xl text-[#1B2D4F]"
              >
                Practical help from first shortlist to final report
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B2D4F] hover:text-[#3B5875] transition-colors shrink-0 cursor-pointer"
            >
              <span>View full service details</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {CORE_SERVICES.map((service, idx) => {
              const isWide = idx === 0 || idx === 3;
              const isDark = idx === 0;
              return (
                <div
                  key={service.id}
                  className={`${isWide ? 'md:col-span-7' : 'md:col-span-5'} ${
                    isDark ? 'surface-card-navy' : 'surface-card-soft'
                  } flex flex-col justify-between gap-6`}
                >
                  <div className="space-y-3">
                    <p className={`text-xs font-medium ${isDark ? 'text-[#C5DCED]' : 'text-[#3B5875]'}`}>
                      {service.number}. {service.platforms.join(' & ')}
                    </p>
                    <h3
                      className={`font-heading font-bold text-xl sm:text-2xl ${
                        isDark ? 'text-white' : 'text-[#1B2D4F]'
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        isDark ? 'text-[#E8F0F7]/92' : 'text-[#283E5E]'
                      }`}
                    >
                      {service.fullDesc}
                    </p>
                  </div>

                  <div
                    className={`pt-4 border-t text-xs ${
                      isDark
                        ? 'border-white/15 text-[#C5DCED]'
                        : 'border-[#4A6B8A]/15 text-[#3B5875]'
                    }`}
                  >
                    {service.keyDeliverables.slice(0, 2).join(' · ')}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="scroll-mt-24 space-y-10" aria-labelledby="how-heading">
          <div className="border-b border-[#4A6B8A]/18 pb-6 space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#3B5875]">
              Process
            </p>
            <h2
              id="how-heading"
              className="font-heading font-bold text-2xl sm:text-3xl text-[#1B2D4F]"
            >
              How it works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_WE_WORK_STEPS.map((item) => (
              <div key={item.step} className="surface-card flex flex-col gap-3">
                <span className="font-heading font-bold text-2xl text-[#3B5875] tabular-nums">
                  {item.step}
                </span>
                <h3 className="font-heading font-bold text-lg text-[#1B2D4F] leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#283E5E] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Sample Shortlist (5 Flippable Cards) */}
        <SampleShortlistSection />

        {/* Positioning: Who this is for / Not a fit if + Markets + Channel Scope */}
        <PositioningSection showScopeMatrix />

        {/* Guiding Principles */}
        <section className="space-y-10" aria-labelledby="pillars-heading">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#3B5875]">
              Approach
            </p>
            <h2
              id="pillars-heading"
              className="font-heading font-bold text-2xl sm:text-3xl text-[#1B2D4F]"
            >
              How we keep partnerships grounded
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {AGENCY_PILLARS.map((pillar) => (
              <div key={pillar.number} className="surface-card-soft flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <span className="font-heading font-bold text-sm text-[#3B5875] tabular-nums">
                    {pillar.number}.
                  </span>
                  <h3 className="font-heading font-bold text-lg text-[#1B2D4F]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs font-medium text-[#3B5875]">
                    {pillar.subtitle}
                  </p>
                  <p className="text-sm text-[#283E5E] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#4A6B8A]/14 flex items-center gap-2 text-xs text-[#3B5875]">
                  <Check className="w-3.5 h-3.5 text-[#1B2D4F] shrink-0" aria-hidden="true" />
                  <span>Applied to every shortlist</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Rough Campaign Planner */}
        <section>
          <CampaignEstimator
            onSelectStrategy={onPresetContact}
            onNavigateContact={() => onNavigate('contact')}
          />
        </section>

        {/* Founder Section */}
        <FounderSection
          compact
          actionLabel="Read more on the About page"
          onAction={() => onNavigate('about')}
        />

        {/* Final CTA */}
        <section className="bg-[#1B2D4F] text-white rounded-xl p-8 sm:p-14 text-center space-y-5">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white max-w-2xl mx-auto">
            Start with a free 5-creator shortlist
          </h2>
          <p className="text-sm sm:text-base text-[#C5DCED] max-w-lg mx-auto leading-relaxed">
            Tell us about your brand and goals. We will research five YouTube or TikTok creators and send back plain-English notes on why each one fits—with no obligation.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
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
