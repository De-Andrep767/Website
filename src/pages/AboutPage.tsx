import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { PageType } from '../types';
import { Shield, Heart, LineChart, Award, ArrowRight, Mail, Linkedin, UserCheck } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageType) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const values = [
    {
      title: 'TRANSPARENCY AS DEFAULT',
      desc: 'No hidden markups, no inflated engagement stats, and no vague monthly reports. You see every creator rate, metric, and decision.',
      icon: Shield,
    },
    {
      title: 'CREATOR RESPECT AS CURRENCY',
      desc: 'Creators work best when treated as valued creative partners rather than ad space. We build genuine relationships that reflect in final content.',
      icon: Heart,
    },
    {
      title: 'RIGOROUS DATA OVER VANITY',
      desc: 'Follower counts lie; view stability and audience sentiment do not. We vet creators on authentic engagement and brand safety.',
      icon: LineChart,
    },
    {
      title: 'SUSTAINED BRAND RECALL',
      desc: 'We focus on building repeatable, scalable creator channels that drive sustained customer acquisition over one-off viral lotteries.',
      icon: Award,
    },
  ];

  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <HeroSection
        timeOfDay="daylight"
        eyebrow="PHILOSOPHY & ORIGIN"
        title={
          <span>
            TRANSPARENCY BY<br />
            <span className="text-[#4A6B8A]">DESIGNED CLARITY</span>
          </span>
        }
        subtitle="Crystal Skys Media was founded to give lifestyle, travel, beauty, and fashion brands a transparent, brand-side partner for creator marketing on YouTube and TikTok."
        badgeText="100% Founder Direct Leadership by De-André Phillip"
      >
        <button
          onClick={() => onNavigate('contact')}
          className="cta-button"
        >
          <span>Connect With De-André</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </HeroSection>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-24">
        {/* Founder Story Card */}
        <section className="bg-white rounded-xl p-8 sm:p-12 border border-[#4A6B8A]/20 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 flex flex-col items-center text-center p-6 bg-[#E8F0F7] rounded-lg border border-[#4A6B8A]/15 space-y-4">
            <div className="w-24 h-24 rounded-full bg-[#1B2D4F] flex items-center justify-center text-[#D4A5B0] shadow-md">
              <UserCheck className="w-10 h-10" />
            </div>

            <div>
              <h3 className="font-heading font-extrabold text-xl text-[#1B2D4F]">
                DE-ANDRÉ PHILLIP
              </h3>
              <p className="text-xs font-bold uppercase tracking-wider text-[#4A6B8A]">
                FOUNDER & AGENCY LEAD
              </p>
            </div>

            <p className="text-xs text-[#1B2D4F]/75 font-light leading-relaxed">
              Leading every brand inquiry, creator audit, and campaign strategy personally from NYC.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href="mailto:deandre@crystalskysmedia.com"
                className="p-2 rounded bg-white border border-[#4A6B8A]/20 text-[#1B2D4F] hover:text-[#D4A5B0] transition-colors"
                title="Email De-André"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded bg-white border border-[#4A6B8A]/20 text-[#1B2D4F] hover:text-[#D4A5B0] transition-colors"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-7 space-y-4">
            <p className="section-title text-xs font-bold uppercase tracking-[3px] text-[#4A6B8A]">
              THE FOUNDER STORY
            </p>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1B2D4F] uppercase tracking-tight">
              WHY I BUILT CRYSTAL SKYS MEDIA
            </h2>

            <p className="text-sm text-[#1B2D4F]/80 font-light leading-relaxed">
              Too many traditional influencer marketing agencies operate on volume rather than precision. They promise high-level strategy during sales calls, then pass campaign execution off to junior coordinators who rely on automated follower metrics.
            </p>

            <p className="text-sm text-[#1B2D4F]/80 font-light leading-relaxed">
              I created <strong>Crystal Skys Media</strong> to offer something different: a brand-side boutique studio that treats influencer partnerships like strategic investment portfolios. We focus strictly on YouTube and TikTok because these platforms offer genuine storytelling depth for lifestyle, travel, beauty, and fashion products.
            </p>

            <p className="text-sm text-[#1B2D4F]/80 font-light leading-relaxed">
              Our commitment is simple: total honesty, deep creator vetting, and personal founder accountability at every step.
            </p>
          </div>
        </section>

        {/* Honest Early Stage Posture */}
        <section className="bg-[#1B2D4F] text-white rounded-xl p-8 sm:p-12 border border-[#A8C4D8]/20 shadow-xl space-y-6">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <p className="text-xs font-bold uppercase tracking-[3px] text-[#D4A5B0]">
              CRYSTALLINE TRANSPARENCY
            </p>
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white uppercase tracking-tight">
              NO MANUFACTURED CASE STUDIES. NO RECYCLED LOGOS.
            </h2>
            <p className="text-sm text-[#E8F0F7]/85 font-light leading-relaxed">
              Many agencies hide behind inflated metrics, purchased case studies, or logos of brands they touched for a single one-off campaign years ago. We choose a different path.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
            <div className="p-5 rounded bg-white/5 border border-white/10 space-y-2">
              <h4 className="font-heading font-bold text-xs uppercase text-[#D4A5B0]">
                Undivided Focus
              </h4>
              <p className="text-xs text-[#E8F0F7]/80 font-light">
                Your campaign is our primary focus—not account #47 in a bloated agency queue.
              </p>
            </div>

            <div className="p-5 rounded bg-white/5 border border-white/10 space-y-2">
              <h4 className="font-heading font-bold text-xs uppercase text-[#D4A5B0]">
                100% Founder Direct
              </h4>
              <p className="text-xs text-[#E8F0F7]/80 font-light">
                De-André handles every creator email, negotiation, and report personally.
              </p>
            </div>

            <div className="p-5 rounded bg-white/5 border border-white/10 space-y-2">
              <h4 className="font-heading font-bold text-xs uppercase text-[#D4A5B0]">
                Zero Markup Hidden
              </h4>
              <p className="text-xs text-[#E8F0F7]/80 font-light">
                Transparent service fees with direct pass-through creator pricing.
              </p>
            </div>
          </div>
        </section>

        {/* Values in Bento Grid */}
        <section className="space-y-10">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <p className="section-title text-xs font-bold uppercase tracking-[3px] text-[#4A6B8A]">
              GUIDING BELIEFS
            </p>
            <h2 className="font-heading font-extrabold text-3xl text-[#1B2D4F] uppercase tracking-tight">
              OUR CORE VALUES
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v, i) => {
              const IconComp = v.icon;
              return (
                <div key={i} className="bento-card flex items-start gap-5">
                  <div className="w-12 h-12 rounded bg-[#1B2D4F] flex items-center justify-center text-[#D4A5B0] shrink-0">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-heading font-bold text-lg text-[#1B2D4F] uppercase">
                      {v.title}
                    </h3>
                    <p className="text-xs text-[#1B2D4F]/80 font-light leading-relaxed">
                      {v.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-white rounded-xl p-8 sm:p-12 border border-[#4A6B8A]/20 text-center space-y-6">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1B2D4F] uppercase">
            LET'S DISCUSS HOW WE CAN SUPPORT YOUR BRAND
          </h2>
          <p className="text-sm text-[#4A6B8A] font-light max-w-md mx-auto">
            Whether you are launching your first YouTube sponsorship or seeking a dedicated partner to audit your current creator roster, De-André is ready to connect.
          </p>
          <div>
            <button
              onClick={() => onNavigate('contact')}
              className="cta-button text-xs font-bold uppercase"
            >
              <span>Get In Touch With De-André</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
