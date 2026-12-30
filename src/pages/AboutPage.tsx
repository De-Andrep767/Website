import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { FounderSection } from '../components/FounderSection';
import { BookCallLink } from '../components/BookCallLink';
import { PageType } from '../types';
import { Shield, Heart, LineChart, Compass, ArrowRight } from 'lucide-react';
import { CTA_PRIMARY_LABEL, FOUNDER_NAME } from '../data/agencyData';

interface AboutPageProps {
  onNavigate: (page: PageType) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const values = [
    {
      title: 'Transparency by default',
      desc: 'You see creator quotes, reasoning for every recommendation and what goes into our flat management fee.',
      icon: Shield,
    },
    {
      title: 'Respect for creators',
      desc: 'Creators produce their strongest work when treated as thoughtful partners instead of generic ad slots.',
      icon: Heart,
    },
    {
      title: 'Real signals over vanity numbers',
      desc: 'Follower counts alone rarely tell the story. We pay attention to view consistency, audience fit, comments and sponsor load.',
      icon: LineChart,
    },
    {
      title: 'Focused scope',
      desc: 'Staying focused on YouTube and TikTok across lifestyle, travel, beauty and fashion keeps our research grounded.',
      icon: Compass,
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Daylight Hero with dark text */}
      <HeroSection
        timeOfDay="daylight"
        eyebrow="About"
        title="Plain-spoken creator partnerships, led by the founder"
        subtitle="Crystal Skys Media was built to give lifestyle, travel, beauty and fashion brands a candid, brand-side partner for YouTube and TikTok."
        note="No invented logos. No junior hand-offs."
      >
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="cta-button"
        >
          <span>{CTA_PRIMARY_LABEL}</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </HeroSection>

      <div className="max-w-7xl w-full mx-auto px-5 sm:px-6 lg:px-10 py-16 sm:py-24 space-y-24">
        {/* Prominent Founder Section with portrait, credentials placeholder & LinkedIn */}
        <FounderSection
          prominent
          actionLabel={CTA_PRIMARY_LABEL}
          onAction={() => onNavigate('contact')}
        />

        {/* Early-Stage Transparency Note */}
        <section className="bg-[#1B2D4F] text-white rounded-xl p-8 sm:p-12 space-y-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#E2BCC6]">
              Early-stage posture
            </p>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-white">
              Straightforward about where we are
            </h2>
            <p className="text-sm sm:text-base text-[#E8F0F7]/92 leading-relaxed">
              Rather than fabricating case studies or borrowing logos, we lead with a free, no-obligation 5-creator shortlist so you can judge our research and vetting firsthand before committing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-lg bg-white/8 border border-white/15 space-y-2">
              <h3 className="font-heading font-semibold text-base text-[#E8C5CE]">
                Focused attention
              </h3>
              <p className="text-sm text-[#E8F0F7]/90 leading-relaxed">
                We take on a small slate of brands so your research gets genuine time and judgment.
              </p>
            </div>
            <div className="p-5 rounded-lg bg-white/8 border border-white/15 space-y-2">
              <h3 className="font-heading font-semibold text-base text-[#E8C5CE]">
                Founder accountability
              </h3>
              <p className="text-sm text-[#E8F0F7]/90 leading-relaxed">
                {FOUNDER_NAME} handles every creator outreach, negotiation and campaign note directly.
              </p>
            </div>
            <div className="p-5 rounded-lg bg-white/8 border border-white/15 space-y-2">
              <h3 className="font-heading font-semibold text-base text-[#E8C5CE]">
                Clear fee structure
              </h3>
              <p className="text-sm text-[#E8F0F7]/90 leading-relaxed">
                Flat management fees agreed upfront with creator quotes shared openly.
              </p>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="space-y-10" aria-labelledby="values-heading">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#3B5875]">
              Principles
            </p>
            <h2
              id="values-heading"
              className="font-heading font-bold text-2xl sm:text-3xl text-[#1B2D4F]"
            >
              What guides our work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v) => {
              const IconComp = v.icon;
              return (
                <div key={v.title} className="surface-card flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#E8F0F7] flex items-center justify-center text-[#1B2D4F] shrink-0">
                    <IconComp className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-heading font-bold text-lg text-[#1B2D4F]">
                      {v.title}
                    </h3>
                    <p className="text-sm text-[#283E5E] leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-white rounded-xl p-8 sm:p-12 border border-[#4A6B8A]/18 text-center space-y-5">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#1B2D4F]">
            Judge our work on a real shortlist
          </h2>
          <p className="text-sm sm:text-base text-[#283E5E] max-w-md mx-auto">
            Send over a few details about your brand and we will respond with five researched creator suggestions—no obligation.
          </p>
          <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="cta-button w-full sm:w-auto"
            >
              <span>{CTA_PRIMARY_LABEL}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
            <BookCallLink variant="light-bg" className="w-full sm:w-auto" />
          </div>
        </section>
      </div>
    </div>
  );
};
