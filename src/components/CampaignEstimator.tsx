import React, { useState } from 'react';
import { ArrowRight, Video, FileCheck2 } from 'lucide-react';
import { CTA_PRIMARY_LABEL } from '../data/agencyData';
import { PresetStrategy } from '../types';

interface CampaignEstimatorProps {
  onSelectStrategy?: (data: PresetStrategy) => void;
  onNavigateContact?: () => void;
}

export const CampaignEstimator: React.FC<CampaignEstimatorProps> = ({
  onSelectStrategy,
  onNavigateContact,
}) => {
  const [platform, setPlatform] = useState<'YouTube' | 'TikTok' | 'Both'>('YouTube');
  const [category, setCategory] = useState<'Lifestyle' | 'Travel' | 'Beauty' | 'Fashion'>('Lifestyle');
  const [budgetTier, setBudgetTier] = useState<'$5k-$15k' | '$15k-$30k' | '$30k+'>('$15k-$30k');

  const getPlanningEstimate = () => {
    if (budgetTier === '$5k-$15k') {
      return {
        creatorCount: 'Small test roster (rough planning range)',
        formatMix:
          platform === 'YouTube'
            ? 'Focused YouTube integrations paired with optional Shorts cutdowns'
            : platform === 'TikTok'
            ? 'Compact set of TikTok creator videos for message testing'
            : 'Balanced pilot combining YouTube context with TikTok reach',
        vettingFocus:
          'Smaller niche creators checked closely for view consistency and real audience dialogue.',
      };
    }
    if (budgetTier === '$15k-$30k') {
      return {
        creatorCount: 'Mid-sized campaign roster (rough planning range)',
        formatMix:
          platform === 'YouTube'
            ? 'Mix of mid-tier YouTube integrations across complementary sub-niches'
            : platform === 'TikTok'
            ? 'Multi-creator TikTok wave with optional paid usage rights discussion'
            : 'Coordinated YouTube integrations reinforced by TikTok creator clips',
        vettingFocus:
          'Channel stability, audience alignment and sponsor spacing across recent uploads.',
      };
    }
    return {
      creatorCount: 'Broader multi-creator wave (rough planning range)',
      formatMix:
        platform === 'YouTube'
          ? 'Anchor YouTube partnerships with options for recurring follow-up reads'
          : platform === 'TikTok'
          ? 'Broad TikTok launch wave with usage rights planned upfront'
          : 'Full cross-platform mix balancing long-form storytelling and short-form frequency',
      vettingFocus:
        'Full manual screening, competitor exclusivity checks and clear usage-rights negotiation.',
    };
  };

  const output = getPlanningEstimate();

  const handleApply = () => {
    if (onSelectStrategy) {
      onSelectStrategy({ platform, category, budget: budgetTier });
    }
    if (onNavigateContact) {
      onNavigateContact();
    }
  };

  return (
    <div className="bg-[#1B2D4F] text-[#E8F0F7] rounded-xl p-6 sm:p-10 border border-[#A8C4D8]/20 shadow-lg space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#A8C4D8]/20">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold tracking-wider text-[#A8C4D8]">
            Campaign planning tool
          </p>
          <h3 className="font-heading font-bold text-2xl text-white">
            Rough campaign planner
          </h3>
        </div>
        <p className="text-sm text-[#C5DCED] max-w-sm">
          Choose a platform, niche and budget range to see a planning estimate you can bring straight into your shortlist request.
        </p>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Platform */}
        <div className="space-y-2">
          <span className="block text-xs font-semibold text-[#C5DCED]">
            Platform focus
          </span>
          <div className="grid grid-cols-3 gap-1 p-1 bg-white/10 rounded-lg border border-white/10">
            {(['YouTube', 'TikTok', 'Both'] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setPlatform(item)}
                className={`py-2.5 px-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  platform === item
                    ? 'bg-[#D4A5B0] text-[#1B2D4F]'
                    : 'text-[#E8F0F7]/85 hover:text-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Niche */}
        <div className="space-y-2">
          <span className="block text-xs font-semibold text-[#C5DCED]">
            Category
          </span>
          <div className="grid grid-cols-2 gap-1 p-1 bg-white/10 rounded-lg border border-white/10">
            {(['Lifestyle', 'Travel', 'Beauty', 'Fashion'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`py-2.5 px-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#D4A5B0] text-[#1B2D4F]'
                    : 'text-[#E8F0F7]/85 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Budget */}
        <div className="space-y-2">
          <span className="block text-xs font-semibold text-[#C5DCED]">
            Campaign budget range
          </span>
          <div className="grid grid-cols-3 gap-1 p-1 bg-white/10 rounded-lg border border-white/10">
            {(['$5k-$15k', '$15k-$30k', '$30k+'] as const).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setBudgetTier(tier)}
                className={`py-2.5 px-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer tabular-nums ${
                  budgetTier === tier
                    ? 'bg-[#D4A5B0] text-[#1B2D4F]'
                    : 'text-[#E8F0F7]/85 hover:text-white'
                }`}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Output */}
      <div className="p-5 sm:p-6 rounded-lg bg-white/6 border border-white/12 flex flex-col lg:flex-row items-stretch justify-between gap-6">
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <span className="text-xs font-medium text-[#A8C4D8]">
              Planning estimate · {category}
            </span>
            <p className="text-sm sm:text-base font-semibold text-white flex items-start gap-2">
              <Video className="w-4 h-4 text-[#D4A5B0] shrink-0 mt-1" />
              <span>{output.creatorCount}</span>
            </p>
            <p className="text-xs sm:text-sm text-[#E8F0F7]/85 leading-relaxed">
              {output.formatMix}
            </p>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-medium text-[#A8C4D8]">
              Vetting emphasis
            </span>
            <p className="text-sm sm:text-base font-semibold text-white flex items-start gap-2">
              <FileCheck2 className="w-4 h-4 text-[#A8C4D8] shrink-0 mt-1" />
              <span>Manual channel review</span>
            </p>
            <p className="text-xs sm:text-sm text-[#E8F0F7]/85 leading-relaxed">
              {output.vettingFocus}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center items-start lg:items-end border-t lg:border-t-0 lg:border-l border-white/12 pt-5 lg:pt-0 lg:pl-6 gap-2 shrink-0">
          <button
            type="button"
            onClick={handleApply}
            className="cta-button-rose text-sm w-full sm:w-auto"
          >
            <span>{CTA_PRIMARY_LABEL}</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
          <span className="text-xs text-[#C5DCED]">
            Planning estimates only — final scope depends on creator quotes.
          </span>
        </div>
      </div>
    </div>
  );
};
