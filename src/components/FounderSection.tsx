import React, { useState } from 'react';
import { Mail, Linkedin, ArrowRight } from 'lucide-react';
import { FOUNDER_EMAIL, FOUNDER_NAME, LINKEDIN_URL } from '../data/agencyData';

interface FounderSectionProps {
  onAction?: () => void;
  actionLabel?: string;
  compact?: boolean;
}

export const FounderSection: React.FC<FounderSectionProps> = ({
  onAction,
  actionLabel = 'Read more about our approach',
  compact = false,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      className="bg-white rounded-xl border border-[#4A6B8A]/18 overflow-hidden"
      aria-labelledby="founder-heading"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
        {/* Founder portrait slot with graceful monogram fallback */}
        <div className="md:col-span-5 bg-[#E8F0F7] p-8 sm:p-10 flex flex-col items-center justify-center text-center gap-4 border-b md:border-b-0 md:border-r border-[#4A6B8A]/15">
          {!imageError ? (
            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-2 border-white shadow-md bg-[#1B2D4F]">
              <img
                src="./images/founder.jpg"
                alt={`Portrait of ${FOUNDER_NAME}, founder of Crystal Skys Media`}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover object-[50%_20%]"
              />
            </div>
          ) : (
            <div
              className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#1B2D4F] text-[#E8F0F7] flex items-center justify-center shadow-md border-2 border-white select-none"
              aria-label={`Monogram for ${FOUNDER_NAME}`}
            >
              <span className="font-heading font-bold text-4xl sm:text-5xl tracking-tight text-[#E8F0F7]">
                DP
              </span>
            </div>
          )}

          <div className="space-y-1">
            <h3 className="font-heading font-bold text-lg text-[#1B2D4F]">
              {FOUNDER_NAME}
            </h3>
            <p className="text-xs font-medium text-[#4A6B8A]">
              Founder, Crystal Skys Media
            </p>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <a
              href={`mailto:${FOUNDER_EMAIL}`}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-white border border-[#4A6B8A]/20 text-xs font-medium text-[#1B2D4F] hover:border-[#1B2D4F] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
            {LINKEDIN_URL && (
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-white border border-[#4A6B8A]/20 text-xs font-medium text-[#1B2D4F] hover:border-[#1B2D4F] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
            )}
          </div>
        </div>

        {/* Copy column */}
        <div className="md:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-center gap-4">
          <p className="text-xs font-semibold tracking-wider text-[#4A6B8A]">
            Founder-led from day one
          </p>
          <h2
            id="founder-heading"
            className="font-heading font-bold text-2xl sm:text-3xl text-[#1B2D4F] leading-tight"
          >
            {compact
              ? 'You work directly with the person doing the research.'
              : 'Why I started Crystal Skys Media'}
          </h2>
          <p className="text-sm sm:text-base text-[#283E5E] leading-relaxed">
            I started Crystal Skys Media to give lifestyle, travel, beauty and fashion brands a more honest alternative to volume-driven influencer agencies. Every shortlist, creator email, rate conversation and wrap-up report is handled personally—no junior hand-offs and no invented credentials.
          </p>
          {!compact && (
            <p className="text-sm sm:text-base text-[#283E5E] leading-relaxed">
              Being an early-stage studio is something I am upfront about. It means we take on a focused slate of brands and put real care into reviewing how creators actually show up for their audience on YouTube and TikTok.
            </p>
          )}
          <div className="pt-2">
            {onAction && (
              <button
                type="button"
                onClick={onAction}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B2D4F] hover:text-[#4A6B8A] transition-colors cursor-pointer"
              >
                <span>{actionLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
