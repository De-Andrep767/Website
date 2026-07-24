import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, Video, Sparkles } from 'lucide-react';

interface CampaignEstimatorProps {
  onSelectStrategy?: (data: { platform: string; category: string; budget: string }) => void;
  onNavigateContact?: () => void;
}

export const CampaignEstimator: React.FC<CampaignEstimatorProps> = ({
  onSelectStrategy,
  onNavigateContact,
}) => {
  const [platform, setPlatform] = useState<'YouTube' | 'TikTok' | 'Both'>('YouTube');
  const [category, setCategory] = useState<'Lifestyle' | 'Travel' | 'Beauty' | 'Fashion'>('Lifestyle');
  const [budgetTier, setBudgetTier] = useState<'$5k-$15k' | '$15k-$30k' | '$30k+'>('$15k-$30k');

  const getStrategyOutput = () => {
    if (budgetTier === '$5k-$15k') {
      return {
        creatorCount: '3 to 6 Vetted Creators',
        formatMix: platform === 'YouTube' 
          ? '2 Dedicated Integrations + Shorts Cross-Posts' 
          : platform === 'TikTok'
          ? '5 High-Impact TikTok UGC & Creator Posts'
          : '1 Long-form YouTube + 4 TikTok Creator Clips',
        vettingFocus: 'Micro & Rising Creators with 8%+ Engagement Rates',
        timeline: '14 Days to First Creator Pitch',
      };
    } else if (budgetTier === '$15k-$30k') {
      return {
        creatorCount: '8 to 14 Vetted Creators',
        formatMix: platform === 'YouTube' 
          ? '4 Mid-Tier Dedicated Integrations + Shorts' 
          : platform === 'TikTok'
          ? '12 Series-Based Creator Videos + Whitelisting'
          : '3 YouTube Mid-Tier Integrations + 8 TikTok Clips',
        vettingFocus: 'Consistent View-to-Subscriber Ratios & Niche Authority',
        timeline: '10 Days to First Creator Pitch',
      };
    } else {
      return {
        creatorCount: '15+ Strategic Creators',
        formatMix: platform === 'YouTube' 
          ? 'Anchor YouTube Integrations + Multi-Month Sponsorships' 
          : platform === 'TikTok'
          ? 'Multi-Creator Wave Launch + Paid Whitelisting'
          : 'Dedicated YouTube Ambassadors + TikTok Blitz',
        vettingFocus: 'Comprehensive Brand Safety Audit & Usage Rights Terms',
        timeline: '7 Days to First Creator Pitch',
      };
    }
  };

  const output = getStrategyOutput();

  const handleApply = () => {
    if (onSelectStrategy) {
      onSelectStrategy({ platform, category, budget: budgetTier });
    }
    if (onNavigateContact) {
      onNavigateContact();
    }
  };

  return (
    <div className="bg-[#1B2D4F] text-[#E8F0F7] rounded-xl p-8 sm:p-10 border border-[#A8C4D8]/20 shadow-xl relative overflow-hidden space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#A8C4D8]/20">
        <div>
          <p className="text-xs font-bold uppercase tracking-[3px] text-[#A8C4D8] mb-1">
            INTERACTIVE STRATEGY MODELLER
          </p>
          <h3 className="font-heading font-extrabold text-2xl text-white uppercase tracking-tight">
            CRYSTAL CAMPAIGN BLUEPRINT
          </h3>
        </div>
        <p className="text-xs text-[#A8C4D8] max-w-xs font-light">
          Model target creator volume, content mix, and vetting standards for your brand.
        </p>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Step 1: Platform */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold uppercase tracking-widest text-[#A8C4D8]">
            1. Platform Focus
          </label>
          <div className="grid grid-cols-3 gap-1 p-1 bg-white/10 rounded-md border border-white/10">
            {(['YouTube', 'TikTok', 'Both'] as const).map((item) => (
              <button
                key={item}
                onClick={() => setPlatform(item)}
                className={`py-2 px-1 text-xs font-bold uppercase tracking-wider rounded transition-all ${
                  platform === item
                    ? 'bg-[#D4A5B0] text-white shadow-sm'
                    : 'text-[#E8F0F7]/80 hover:text-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Category */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold uppercase tracking-widest text-[#A8C4D8]">
            2. Vertical Focus
          </label>
          <div className="grid grid-cols-2 gap-1 p-1 bg-white/10 rounded-md border border-white/10">
            {(['Lifestyle', 'Travel', 'Beauty', 'Fashion'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`py-2 px-1 text-xs font-bold uppercase tracking-wider rounded transition-all ${
                  category === cat
                    ? 'bg-[#D4A5B0] text-white shadow-sm'
                    : 'text-[#E8F0F7]/80 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Step 3: Scale */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold uppercase tracking-widest text-[#A8C4D8]">
            3. Monthly Target Scale
          </label>
          <div className="grid grid-cols-3 gap-1 p-1 bg-white/10 rounded-md border border-white/10">
            {(['$5k-$15k', '$15k-$30k', '$30k+'] as const).map((tier) => (
              <button
                key={tier}
                onClick={() => setBudgetTier(tier)}
                className={`py-2 px-1 text-xs font-bold uppercase tracking-wider rounded transition-all ${
                  budgetTier === tier
                    ? 'bg-[#D4A5B0] text-white shadow-sm'
                    : 'text-[#E8F0F7]/80 hover:text-white'
                }`}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Strategy Output Card */}
      <div className="p-6 rounded-lg bg-white/5 border border-white/10 flex flex-col md:flex-row items-stretch justify-between gap-6">
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#A8C4D8]">
              Target Allocation ({category})
            </span>
            <p className="text-base font-bold text-white flex items-center gap-2">
              <Video className="w-4 h-4 text-[#D4A5B0]" />
              <span>{output.creatorCount}</span>
            </p>
            <p className="text-xs text-[#E8F0F7]/80 font-light">{output.formatMix}</p>
          </div>

          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#A8C4D8]">
              Due Diligence Benchmark
            </span>
            <p className="text-base font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#A8C4D8]" />
              <span>100% Vetted Transparency</span>
            </p>
            <p className="text-xs text-[#E8F0F7]/80 font-light">{output.vettingFocus}</p>
          </div>
        </div>

        <div className="flex flex-col justify-center items-start md:items-end border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6">
          <button
            onClick={handleApply}
            className="cta-button text-xs font-bold uppercase"
          >
            <span>Discuss With De-André</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <span className="text-[11px] text-[#A8C4D8] font-light mt-2">
            Direct response within 24 hours
          </span>
        </div>
      </div>
    </div>
  );
};
