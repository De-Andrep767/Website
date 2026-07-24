import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { CampaignEstimator } from '../components/CampaignEstimator';
import { AGENCY_PILLARS, HOW_WE_WORK_STEPS } from '../data/agencyData';
import { PageType } from '../types';
import {
  ShieldCheck,
  HeartHandshake,
  Target,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Video,
  Check
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageType) => void;
  onPresetContact?: (data: { platform: string; category: string; budget: string }) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onPresetContact }) => {
  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section matching HTML template */}
      <HeroSection
        timeOfDay="dawn"
        showLogoEmblem={true}
        eyebrow="BRAND-SIDE INFLUENCER MARKETING"
        title={
          <span>
            CLARITY IN THE<br />
            <span className="text-[#4A6B8A]">INFLUENCE ERA</span>
          </span>
        }
        subtitle="We bridge the gap between premium lifestyle, travel, beauty, and fashion brands and the world’s most impactful creators with crystalline transparency."
        badgeText="No manufactured case studies. No inflated metrics. Direct founder leadership by De-André Phillip."
      >
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={() => onNavigate('contact')}
            className="cta-button"
          >
            <span>Secure Your Ascent</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => onNavigate('services')}
            className="cta-button-navy"
          >
            <span>Explore Capabilities</span>
          </button>
        </div>
      </HeroSection>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-28">
        {/* OUR CAPABILITIES - Bento Grid matching HTML template */}
        <section className="space-y-10" id="services">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#4A6B8A]/20 pb-6">
            <div>
              <p className="section-title text-xs font-bold uppercase tracking-[3px] text-[#4A6B8A]">
                OUR CAPABILITIES
              </p>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#1B2D4F] uppercase tracking-tight">
                PRECISION CREATOR SERVICES
              </h2>
            </div>
            <p className="text-sm text-[#4A6B8A] max-w-md font-light">
              Structured bento capabilities engineered for high-intent creator activations on YouTube and TikTok.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Featured Card 1 - Strategic Discovery */}
            <div className="bento-card-navy md:col-span-2 min-h-[280px]">
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#D4A5B0]">
                  01 • Core Capability
                </span>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white uppercase tracking-tight">
                  STRATEGIC DISCOVERY & AUDIENCE MATCHING
                </h3>
                <p className="text-sm text-[#E8F0F7]/90 font-light leading-relaxed max-w-xl">
                  We use proprietary vetting to find the top 1% of lifestyle, travel, beauty, and fashion creators on YouTube and TikTok who align with your brand's core DNA and target demographics.
                </p>
              </div>

              <div className="pt-6 flex items-center justify-between border-t border-white/10 text-xs text-[#A8C4D8]">
                <span>YouTube & TikTok Channel Mapping</span>
                <button
                  onClick={() => onNavigate('services')}
                  className="hover:text-[#D4A5B0] inline-flex items-center gap-1 font-bold uppercase tracking-wider"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Card 2 - Full Management */}
            <div className="bento-card min-h-[280px]">
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#4A6B8A]">
                  02 • Operational
                </span>
                <h3 className="font-heading font-extrabold text-xl text-[#1B2D4F] uppercase tracking-tight">
                  FULL CAMPAIGN MANAGEMENT
                </h3>
                <p className="text-xs text-[#1B2D4F]/80 font-light leading-relaxed">
                  End-to-end execution, from personalized creator outreach and rate negotiation to briefing, FTC compliance, and content approvals.
                </p>
              </div>

              <div className="pt-4 border-t border-[#4A6B8A]/15 text-[11px] text-[#4A6B8A] font-semibold uppercase tracking-wider">
                100% Founder Oversight
              </div>
            </div>

            {/* Card 3 - Crystal Analytics */}
            <div className="bento-card min-h-[280px]">
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#4A6B8A]">
                  03 • Reporting
                </span>
                <h3 className="font-heading font-extrabold text-xl text-[#1B2D4F] uppercase tracking-tight">
                  CRYSTAL ANALYTICS & DUE DILIGENCE
                </h3>
                <p className="text-xs text-[#1B2D4F]/80 font-light leading-relaxed">
                  Transparent post-campaign reporting showing real view stability, engagement authenticity, and bottom-line impact—no inflated bot metrics.
                </p>
              </div>

              <div className="pt-4 border-t border-[#4A6B8A]/15 text-[11px] text-[#4A6B8A] font-semibold uppercase tracking-wider">
                Zero Hidden Markups
              </div>
            </div>

            {/* Featured Card 4 - Global Scaling (Ice Blue) */}
            <div className="bento-card-ice md:col-span-2 min-h-[280px]">
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#1B2D4F]">
                  04 • Growth Acceleration
                </span>
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1B2D4F] uppercase tracking-tight">
                  GLOBAL SCALING & PAID WHITELISTING
                </h3>
                <p className="text-sm text-[#1B2D4F]/85 font-light leading-relaxed max-w-xl">
                  Expand your brand’s footprint into new markets with localized influencer strategies and Spark Ads / TikTok whitelisting permissions.
                </p>
              </div>

              <div className="pt-6 flex items-center justify-between border-t border-[#1B2D4F]/15 text-xs text-[#1B2D4F] font-semibold">
                <span>Usage Rights & Ad Boosting Setup</span>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:underline inline-flex items-center gap-1 uppercase tracking-wider"
                >
                  <span>Inquire Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Why Us / Philosophy Pillars */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="section-title text-xs font-bold uppercase tracking-[3px] text-[#4A6B8A]">
              OUR PHILOSOPHY
            </p>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#1B2D4F] uppercase tracking-tight">
              WHY BRANDS CHOOSE CRYSTAL SKYS
            </h2>
            <p className="text-sm text-[#4A6B8A] font-light">
              We lead with total clarity and executive dedication rather than generic SaaS pitches.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {AGENCY_PILLARS.map((pillar) => (
              <div key={pillar.number} className="bento-card">
                <div className="space-y-4">
                  <span className="font-heading font-bold text-3xl text-[#4A6B8A]/40">
                    {pillar.number}
                  </span>
                  <h3 className="font-heading font-extrabold text-lg text-[#1B2D4F] uppercase tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#4A6B8A] font-medium italic">
                    {pillar.subtitle}
                  </p>
                  <p className="text-xs text-[#1B2D4F]/80 font-light leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-[#4A6B8A]/15 flex items-center gap-2 text-[11px] text-[#4A6B8A]">
                  <Check className="w-3.5 h-3.5 text-[#D4A5B0]" />
                  <span>Integrated into every campaign</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Channel Focus: YouTube & TikTok */}
        <section className="bg-[#1B2D4F] text-white rounded-xl p-8 sm:p-12 border border-[#A8C4D8]/20 shadow-xl space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-bold uppercase tracking-[3px] text-[#D4A5B0]">
                SPECIALIZED CHANNELS
              </p>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white uppercase tracking-tight leading-tight">
                DEEP EXPERTISE ON YOUTUBE & TIKTOK
              </h2>
              <p className="text-sm text-[#E8F0F7]/85 font-light leading-relaxed">
                We focus strictly on long-form YouTube integrations and high-converting TikTok creator campaigns where product consideration actually happens.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 text-xs text-[#E8F0F7]">
                  <CheckCircle2 className="w-4 h-4 text-[#D4A5B0] shrink-0 mt-0.5" />
                  <span><strong>YouTube Integrations:</strong> Dedicated vlogs, routine highlights, and long-tail searchable SEO value.</span>
                </div>
                <div className="flex items-start gap-3 text-xs text-[#E8F0F7]">
                  <CheckCircle2 className="w-4 h-4 text-[#D4A5B0] shrink-0 mt-0.5" />
                  <span><strong>TikTok Creator Waves:</strong> Short-form hooks, trend alignment, and Spark Ad whitelisting.</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-lg bg-white/5 border border-white/10 space-y-2">
                <h4 className="font-heading font-bold text-sm text-[#A8C4D8] uppercase">
                  YouTube Long-Form
                </h4>
                <ul className="text-xs text-[#E8F0F7]/80 space-y-1 font-light">
                  <li>• Dedicated vs 60s Integrated</li>
                  <li>• Audience demographic audit</li>
                  <li>• Search & evergreen playback</li>
                </ul>
              </div>

              <div className="p-6 rounded-lg bg-white/5 border border-white/10 space-y-2">
                <h4 className="font-heading font-bold text-sm text-[#A8C4D8] uppercase">
                  TikTok Short-Form
                </h4>
                <ul className="text-xs text-[#E8F0F7]/80 space-y-1 font-light">
                  <li>• Viral hook optimization</li>
                  <li>• Spark Ad whitelisting</li>
                  <li>• Rapid trend turnaround</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How We Work Overview */}
        <section className="space-y-10">
          <div className="border-b border-[#4A6B8A]/20 pb-4">
            <p className="section-title text-xs font-bold uppercase tracking-[3px] text-[#4A6B8A]">
              OPERATIONAL PIPELINE
            </p>
            <h2 className="font-heading font-extrabold text-3xl text-[#1B2D4F] uppercase tracking-tight">
              HOW WE WORK
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_WE_WORK_STEPS.map((item) => (
              <div key={item.step} className="bento-card">
                <div className="space-y-3">
                  <span className="font-heading font-extrabold text-3xl text-[#4A6B8A]/40">
                    {item.step}
                  </span>
                  <h3 className="font-heading font-bold text-base text-[#1B2D4F] uppercase">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#1B2D4F]/75 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Campaign Estimator */}
        <section>
          <CampaignEstimator
            onSelectStrategy={onPresetContact}
            onNavigateContact={() => onNavigate('contact')}
          />
        </section>

        {/* Founder Promise Card */}
        <section className="bg-white rounded-xl p-8 sm:p-12 border border-[#4A6B8A]/20 shadow-sm text-center space-y-6 max-w-4xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[3px] text-[#D4A5B0]">
            DIRECT FOUNDER COMMITMENT
          </p>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1B2D4F] uppercase tracking-tight">
            AN HONEST NOTE ON OUR EARLY-STAGE POSITION
          </h2>
          <blockquote className="text-sm sm:text-base text-[#1B2D4F]/90 font-light italic leading-relaxed max-w-2xl mx-auto">
            "We choose to lead with total honesty rather than manufacturing fake case studies or claiming fictitious past client logos. As an early-stage agency, your brand receives our 100% undivided attention, direct founder management, and zero corporate overhead."
          </blockquote>
          <p className="text-xs font-bold uppercase tracking-wider text-[#4A6B8A]">
            — De-André Phillip • Founder, Crystal Skys Media
          </p>
          <div>
            <button
              onClick={() => onNavigate('about')}
              className="text-xs font-bold uppercase tracking-wider text-[#1B2D4F] hover:text-[#D4A5B0] inline-flex items-center gap-1"
            >
              <span>Read Our Full Philosophy</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-[#1B2D4F] text-white rounded-xl p-10 sm:p-14 text-center space-y-6 shadow-xl relative overflow-hidden">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white uppercase tracking-tight">
            READY TO TRANSCEND YOUR CREATOR INFLUENCE?
          </h2>
          <p className="text-sm text-[#A8C4D8] font-light max-w-lg mx-auto">
            Connect directly with De-André Phillip to map out a tailored YouTube or TikTok campaign strategy.
          </p>
          <div>
            <button
              onClick={() => onNavigate('contact')}
              className="cta-button text-xs font-bold uppercase"
            >
              <span>Secure Your Ascent</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
