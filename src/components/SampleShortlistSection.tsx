import React, { useState } from 'react';
import { RotateCw, Check, X } from 'lucide-react';
import { SAMPLE_SHORTLIST } from '../data/agencyData';

const SampleShortlistSectionInner: React.FC = () => {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setFlippedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section className="space-y-8" aria-labelledby="sample-shortlist-heading">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#4A6B8A]/18 pb-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold tracking-wider text-[#3B5875]">
            How we vet creators
          </p>
          <h2
            id="sample-shortlist-heading"
            className="font-heading font-bold text-2xl sm:text-3xl text-[#1B2D4F]"
          >
            Sample vetting cards
          </h2>
          <p className="text-sm sm:text-base text-[#283E5E] max-w-2xl">
            Select any card to flip it and see the reasoning behind why a creator archetype would make the cut or be left off your shortlist.
          </p>
        </div>

        <p className="text-xs font-medium text-[#3B5875] md:text-right shrink-0">
          Illustrative example, not real creators or clients
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SAMPLE_SHORTLIST.map((card) => {
          const isFlipped = Boolean(flippedIds[card.id]);
          const isPass = card.verdict === 'Would pass';

          return (
            <div key={card.id} className="flip-scene min-h-[340px]">
              <button
                type="button"
                onClick={() => toggleCard(card.id)}
                aria-pressed={isFlipped}
                aria-label={`${card.archetype}. ${isFlipped ? 'Showing vetting notes. Select to return to overview.' : 'Select to flip and see vetting notes.'}`}
                className="w-full h-full text-left cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-[#1B2D4F] block"
              >
                <div className={`flip-card-inner min-h-[340px] ${isFlipped ? 'is-flipped' : ''}`}>
                  {/* Front Face */}
                  <div className="flip-face absolute inset-0 bg-white border border-[#4A6B8A]/18 rounded-xl p-6 flex flex-col justify-between shadow-sm hover:border-[#4A6B8A]/40 transition-colors">
                    <div className="space-y-4">
                      <div className="text-xs text-[#3B5875] flex items-center gap-2">
                        <span>{card.niche}</span>
                        <span aria-hidden="true">·</span>
                        <span>{card.platform}</span>
                      </div>

                      <h3 className="font-heading font-bold text-xl text-[#1B2D4F] leading-snug">
                        {card.archetype}
                      </h3>

                      <p className="text-sm text-[#283E5E] leading-relaxed">
                        {card.summary}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-[#4A6B8A]/14 flex items-center justify-between text-xs font-semibold text-[#1B2D4F]">
                      <span>Flip to see vetting notes</span>
                      <RotateCw className="w-4 h-4 text-[#3B5875] shrink-0" />
                    </div>
                  </div>

                  {/* Back Face */}
                  <div
                    className={`flip-face flip-face-back absolute inset-0 rounded-xl p-6 flex flex-col justify-between border shadow-sm ${
                      isPass
                        ? 'bg-[#F6F0F2] border-[#D4A5B0]/55 text-[#1B2D4F]'
                        : 'bg-[#1B2D4F] border-[#1B2D4F] text-[#E8F0F7]'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 pb-2 border-b border-current/15">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                          {isPass ? (
                            <X className="w-4 h-4 text-[#8B3A4D]" />
                          ) : (
                            <Check className="w-4 h-4 text-[#D4A5B0]" />
                          )}
                          <span>{card.verdict}</span>
                        </span>
                        <span className={`text-[11px] ${isPass ? 'text-[#3B5875]' : 'text-[#A8C4D8]'}`}>
                          {card.niche}
                        </span>
                      </div>

                      <dl className="space-y-2.5 text-xs leading-relaxed">
                        <div>
                          <dt className={`font-semibold ${isPass ? 'text-[#1B2D4F]' : 'text-[#D4A5B0]'}`}>
                            View consistency
                          </dt>
                          <dd className={isPass ? 'text-[#283E5E]' : 'text-[#E8F0F7]/90'}>
                            {card.viewConsistency}
                          </dd>
                        </div>
                        <div>
                          <dt className={`font-semibold ${isPass ? 'text-[#1B2D4F]' : 'text-[#D4A5B0]'}`}>
                            Audience fit
                          </dt>
                          <dd className={isPass ? 'text-[#283E5E]' : 'text-[#E8F0F7]/90'}>
                            {card.audienceFit}
                          </dd>
                        </div>
                        <div>
                          <dt className={`font-semibold ${isPass ? 'text-[#1B2D4F]' : 'text-[#D4A5B0]'}`}>
                            Comment quality
                          </dt>
                          <dd className={isPass ? 'text-[#283E5E]' : 'text-[#E8F0F7]/90'}>
                            {card.commentQuality}
                          </dd>
                        </div>
                        <div>
                          <dt className={`font-semibold ${isPass ? 'text-[#1B2D4F]' : 'text-[#D4A5B0]'}`}>
                            Sponsor saturation
                          </dt>
                          <dd className={isPass ? 'text-[#283E5E]' : 'text-[#E8F0F7]/90'}>
                            {card.sponsorSaturation}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className={`pt-2 flex items-center justify-between text-[11px] font-medium ${isPass ? 'text-[#3B5875]' : 'text-[#A8C4D8]'}`}>
                      <span>Select to flip back</span>
                      <RotateCw className="w-3.5 h-3.5 shrink-0" />
                    </div>
                  </div>
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export const SampleShortlistSection = React.memo(SampleShortlistSectionInner);
