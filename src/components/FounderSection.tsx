import React, { useState } from 'react';
import { Mail, Linkedin, ArrowRight, Award } from 'lucide-react';
import {
  AGENCY_PLACEHOLDERS,
  FOUNDER_EMAIL,
  FOUNDER_NAME,
  LINKEDIN_URL,
  isPlaceholder,
} from '../data/agencyData';

interface FounderSectionProps {
  onAction?: () => void;
  actionLabel?: string;
  compact?: boolean;
  prominent?: boolean;
}

export const FounderSection: React.FC<FounderSectionProps> = ({
  onAction,
  actionLabel = 'Read more about our approach',
  compact = false,
  prominent = false,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      className="bg-white rounded-xl border border-[#4A6B8A]/18 overflow-hidden"
      aria-labelledby="founder-heading"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
        {/* Founder portrait slot with prominent framing option and monogram fallback */}
        <div
          className={`${
            prominent ? 'md:col-span-5' : 'md:col-span-4'
          } bg-[#E8F0F7] p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-4 border-b md:border-b-0 md:border-r border-[#4A6B8A]/15`}
        >
          {!imageError ? (
            <div
              className={
                prominent
                  ? 'w-full max-w-[340px] aspect-[4/5] rounded-xl overflow-hidden border-2 border-white shadow-md bg-[#1B2D4F]'
                  : 'w-40 h-40 sm:w-48 sm:h-48 rounded-2xl overflow-hidden border-2 border-white shadow-md bg-[#1B2D4F]'
              }
            >
              <picture className="w-full h-full block">
                <source
                  type="image/webp"
                  srcSet="/images/founder-480w.webp 480w, /images/founder.webp 720w"
                  sizes={prominent ? '(max-width: 640px) 320px, 340px' : '(max-width: 640px) 160px, 192px'}
                />
                <img
                  src="/images/founder.jpg"
                  alt={`Portrait of ${FOUNDER_NAME}, founder of Crystal Skys Media`}
                  width={720}
                  height={1080}
                  loading={prominent ? 'eager' : 'lazy'}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-[50%_20%]"
                />
              </picture>
            </div>
          ) : (
            <div
              className={
                prominent
                  ? 'w-full max-w-[340px] aspect-[4/5] rounded-xl bg-[#1B2D4F] text-[#E8F0F7] flex items-center justify-center shadow-md border-2 border-white select-none'
                  : 'w-40 h-40 sm:w-48 sm:h-48 rounded-2xl bg-[#1B2D4F] text-[#E8F0F7] flex items-center justify-center shadow-md border-2 border-white select-none'
              }
              aria-label={`Monogram for ${FOUNDER_NAME}`}
            >
              <span className="font-heading font-bold text-5xl sm:text-6xl tracking-tight text-[#E8F0F7]">
                DP
              </span>
            </div>
          )}

          <div className="space-y-1">
            <h3 className="font-heading font-bold text-lg text-[#1B2D4F]">
              {FOUNDER_NAME}
            </h3>
            <p className="text-xs font-medium text-[#314A6B]">
              Founder, Crystal Skys Media
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <a
              href={`mailto:${FOUNDER_EMAIL}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-white border border-[#4A6B8A]/25 text-xs font-semibold text-[#1B2D4F] hover:border-[#1B2D4F] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Email</span>
            </a>
            {LINKEDIN_URL && (
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1B2D4F] text-white border border-[#1B2D4F] text-xs font-semibold hover:bg-[#253d6a] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            )}
          </div>
        </div>

        {/* Copy column */}
        <div
          className={`${
            prominent ? 'md:col-span-7' : 'md:col-span-8'
          } p-8 sm:p-10 lg:p-12 flex flex-col justify-center gap-5`}
        >
          <p className="text-xs font-semibold tracking-wider text-[#3B5875]">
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

          {prominent && !isPlaceholder(AGENCY_PLACEHOLDERS.founderCredentials) && (
            <div className="p-5 rounded-lg bg-[#F4F8FB] border border-[#4A6B8A]/25 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1B2D4F]">
                <Award className="w-4 h-4 text-[#3B5875]" aria-hidden="true" />
                <span>Background & credentials</span>
              </div>
              <p className="text-sm text-[#283E5E] leading-relaxed">
                {AGENCY_PLACEHOLDERS.founderCredentials}
              </p>
              {LINKEDIN_URL && (
                <p className="text-xs text-[#314A6B] pt-1">
                  Connect on LinkedIn:{' '}
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#1B2D4F] underline hover:text-[#3B5875]"
                  >
                    linkedin.com/in/deandrephillip
                  </a>
                </p>
              )}
            </div>
          )}

          <div className="pt-1">
            {onAction && (
              <button
                type="button"
                onClick={onAction}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B2D4F] hover:text-[#3B5875] transition-colors cursor-pointer"
              >
                <span>{actionLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
