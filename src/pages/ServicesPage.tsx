import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { CORE_SERVICES, INDUSTRY_NICHES } from '../data/agencyData';
import { PageType } from '../types';
import { Check, ArrowRight, ShieldCheck, Sparkles, Video, Search } from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (page: PageType) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <HeroSection
        timeOfDay="dusk"
        eyebrow="AGENCY CAPABILITIES"
        title={
          <span>
            PRECISION CREATOR<br />
            <span className="text-[#A8C4D8]">ACTIVATION SERVICES</span>
          </span>
        }
        subtitle="End-to-end influencer marketing built specifically for lifestyle, travel, beauty, and fashion brands seeking high-impact YouTube and TikTok integrations."
        badgeText="100% Direct Founder Leadership • Zero Junior Hand-Offs"
      >
        <button
          onClick={() => onNavigate('contact')}
          className="cta-button"
        >
          <span>Initiate Campaign Discovery</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </HeroSection>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-24">
        {/* Core Services Bento Grid */}
        <section className="space-y-12">
          <div className="border-b border-[#4A6B8A]/20 pb-4">
            <p className="section-title text-xs font-bold uppercase tracking-[3px] text-[#4A6B8A]">
              CORE SERVICE PILLARS
            </p>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#1B2D4F] uppercase tracking-tight">
              THE 4-STEP CAMPAIGN ENGINE
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CORE_SERVICES.map((service, idx) => (
              <div
                key={service.id}
                className={`p-8 rounded-xl border transition-all space-y-6 flex flex-col justify-between ${
                  idx === 0
                    ? 'bg-[#1B2D4F] text-white border-[#A8C4D8]/20 shadow-lg'
                    : 'bg-[#E8F0F7] text-[#1B2D4F] border-[#4A6B8A]/15 hover:bg-white'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-bold uppercase tracking-widest ${
                        idx === 0 ? 'text-[#D4A5B0]' : 'text-[#4A6B8A]'
                      }`}
                    >
                      Pillar 0{idx + 1}
                    </span>
                    <span
                      className={`px-3 py-1 rounded text-[11px] font-bold uppercase tracking-wider ${
                        idx === 0
                          ? 'bg-white/10 text-[#A8C4D8]'
                          : 'bg-[#1B2D4F]/10 text-[#1B2D4F]'
                      }`}
                    >
                      YouTube & TikTok
                    </span>
                  </div>

                  <h3 className="font-heading font-extrabold text-2xl uppercase tracking-tight">
                    {service.title}
                  </h3>

                  <p
                    className={`text-xs font-light leading-relaxed ${
                      idx === 0 ? 'text-[#E8F0F7]/85' : 'text-[#1B2D4F]/80'
                    }`}
                  >
                    {service.fullDesc || service.shortDesc}
                  </p>

                  {/* Bullet points */}
                  <div className="pt-2 space-y-2">
                    {service.keyDeliverables.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2.5 text-xs">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            idx === 0 ? 'text-[#D4A5B0]' : 'text-[#4A6B8A]'
                          }`}
                        />
                        <span className="font-medium">{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className={`pt-6 border-t flex items-center justify-between text-xs font-bold uppercase tracking-wider ${
                    idx === 0
                      ? 'border-white/10 text-[#A8C4D8]'
                      : 'border-[#4A6B8A]/15 text-[#4A6B8A]'
                  }`}
                >
                  <span>100% Transparent Fee Structure</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Verticals Focus */}
        <section className="space-y-10">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <p className="section-title text-xs font-bold uppercase tracking-[3px] text-[#4A6B8A]">
              FOCUSED NICHES
            </p>
            <h2 className="font-heading font-extrabold text-3xl text-[#1B2D4F] uppercase tracking-tight">
              WHO WE WORK WITH
            </h2>
            <p className="text-xs text-[#4A6B8A] font-light">
              We focus strictly on lifestyle sectors where visual storytelling and creator trust drive direct purchasing decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INDUSTRY_NICHES.map((vertical) => (
              <div key={vertical.id} className="bento-card">
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#D4A5B0]">
                    Vertical
                  </span>
                  <h3 className="font-heading font-bold text-lg text-[#1B2D4F] uppercase">
                    {vertical.name}
                  </h3>
                  <p className="text-xs text-[#1B2D4F]/80 font-light leading-relaxed">
                    {vertical.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#4A6B8A]/15 text-[11px] text-[#4A6B8A] font-semibold">
                  Focus: {vertical.focusPlatform}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Agency Comparison Table */}
        <section className="bg-white rounded-xl p-8 sm:p-12 border border-[#4A6B8A]/20 shadow-sm space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="section-title text-xs font-bold uppercase tracking-[3px] text-[#4A6B8A]">
              THE BOUTIQUE DIFFERENCE
            </p>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1B2D4F] uppercase tracking-tight">
              HOW WE COMPARE TO TRADITIONAL AGENCIES
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#1B2D4F] text-white font-heading font-bold uppercase tracking-wider text-[11px]">
                  <th className="p-4 rounded-tl-lg">Dimension</th>
                  <th className="p-4 text-[#D4A5B0]">Crystal Skys Media</th>
                  <th className="p-4 text-[#A8C4D8] rounded-tr-lg">Traditional Agencies</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#4A6B8A]/15 text-[#1B2D4F]">
                <tr>
                  <td className="p-4 font-bold">Account Leadership</td>
                  <td className="p-4 font-medium text-[#1B2D4F] bg-[#E8F0F7]/50">
                    100% Direct Founder (De-André Phillip)
                  </td>
                  <td className="p-4 text-gray-500">Junior Coordinators & Account Managers</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold">Creator Vetting</td>
                  <td className="p-4 font-medium text-[#1B2D4F] bg-[#E8F0F7]/50">
                    Manual view stability & brand safety audits
                  </td>
                  <td className="p-4 text-gray-500">Automated database follower exports</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold">Pricing Transparency</td>
                  <td className="p-4 font-medium text-[#1B2D4F] bg-[#E8F0F7]/50">
                    Flat service fees, 0% creator rate markups
                  </td>
                  <td className="p-4 text-gray-500">Hidden 20-40% markups on creator fees</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold">Communication</td>
                  <td className="p-4 font-medium text-[#1B2D4F] bg-[#E8F0F7]/50">
                    Direct founder Slack / Email access
                  </td>
                  <td className="p-4 text-gray-500">Ticket systems & bi-weekly status calls</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#1B2D4F] text-white rounded-xl p-8 sm:p-12 text-center space-y-6 shadow-xl">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white uppercase tracking-tight">
            READY TO AUDIT YOUR CREATOR STRATEGY?
          </h2>
          <p className="text-sm text-[#A8C4D8] font-light max-w-md mx-auto">
            Schedule a direct 20-minute consultation with De-André Phillip to map out your campaign objectives.
          </p>
          <div>
            <button
              onClick={() => onNavigate('contact')}
              className="cta-button text-xs font-bold uppercase"
            >
              <span>Schedule Direct Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
