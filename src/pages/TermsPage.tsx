import React from 'react';
import { HeroSection } from '../components/HeroSection';
import {
  AGENCY_PLACEHOLDERS,
  FOUNDER_EMAIL,
  FOUNDER_NAME,
  SITE_NAME,
  isPlaceholder,
} from '../data/agencyData';
import { PageType } from '../types';
import { ArrowLeft } from 'lucide-react';

interface TermsPageProps {
  onNavigate: (page: PageType) => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent, page: PageType) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(page);
  };

  const hasLegalEntity = !isPlaceholder(AGENCY_PLACEHOLDERS.legalEntity);
  const hasFeeTerms = !isPlaceholder(AGENCY_PLACEHOLDERS.feeTerms);
  const hasGoverningLaw = !isPlaceholder(AGENCY_PLACEHOLDERS.governingLaw);
  const hasEffectiveDate = !isPlaceholder(AGENCY_PLACEHOLDERS.effectiveDate);

  return (
    <div className="flex flex-col">
      <HeroSection
        timeOfDay="daylight"
        eyebrow="Legal"
        title="Terms of service"
        subtitle="Standard agency terms for browsing this website and engaging Crystal Skys Media for creator partnerships."
      />

      <div className="max-w-3xl w-full mx-auto px-5 sm:px-6 py-16 sm:py-20 space-y-10">
        <article className="bg-white rounded-xl border border-[#4A6B8A]/18 p-6 sm:p-10 space-y-8 text-sm sm:text-base text-[#283E5E] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">1. About these terms</h2>
            <p>
              These terms apply to your use of crystalskysmedia.com and, unless superseded by a separate signed statement of work or master services agreement, to creator marketing services provided by {SITE_NAME}, operated by {FOUNDER_NAME}
              {hasLegalEntity ? ` (${AGENCY_PLACEHOLDERS.legalEntity})` : ''}. By using this website or requesting services, you agree to these terms.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">2. Services</h2>
            <p>
              {SITE_NAME} provides brand-side influencer marketing services for YouTube and TikTok partnerships, including creator research, manual vetting, outreach, rate negotiation, creative briefing, draft coordination, disclosure verification and post-campaign reporting. Specific deliverables, creator counts, platforms and timelines are confirmed in writing for each campaign before work begins.
            </p>
            <p>
              A free 5-creator shortlist is provided strictly as an introductory sample with no obligation on either side to enter into a paid engagement.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">3. Fees and payment</h2>
            <p>
              Management fees are agreed in writing upfront as a flat fee alongside direct creator quotes. Creator compensation is separate from agency management fees unless explicitly stated otherwise in your signed proposal.
            </p>
            {hasFeeTerms && (
              <p>
                Payment schedule, invoicing terms and any late-payment charges:{' '}
                <span className="font-semibold text-[#1B2D4F]">{AGENCY_PLACEHOLDERS.feeTerms}</span>.
              </p>
            )}
            <p>
              Once a creator agreement is approved in writing, the brand is responsible for creator fees incurred under that agreement, including any agreed kill fees if a campaign is cancelled after booking.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">4. Usage rights and intellectual property</h2>
            <p>
              Creators retain ownership of the content they produce unless ownership is expressly transferred in a separate creator contract. Any brand license to repost, repurpose, whitelist, run Spark ads or use creator assets in paid media applies strictly for the duration, territories, channels and formats negotiated in the applicable creator agreement.
            </p>
            <p>
              Brands may not edit, republish or promote creator content beyond the agreed license without prior written permission and any agreed extension fee. Website copy, design and branding on crystalskysmedia.com belong to {SITE_NAME}.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">5. Disclosure and advertising compliance</h2>
            <p>
              Both brand and creator must comply with applicable advertising, endorsement and consumer-protection rules—including FTC endorsement guidelines in the United States, ASA/CMA rules in the UK, or equivalent rules in the target market. We flag required paid-partnership labels and clear verbal or written disclosures during briefing and draft review, but the brand remains responsible for confirming all product claims, regulated-category warnings and legal notices are accurate and compliant before approval.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">6. No guaranteed performance</h2>
            <p>
              Creator content performance depends on platform algorithms, audience reception, product-market fit, offer strength and timing outside our control. {SITE_NAME} does not guarantee specific view counts, click-through rates, follower growth, sales or return on spend. Any figures shown in planning tools are rough estimates only.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">7. Limitation of liability</h2>
            <p>
              To the maximum extent permitted by law, {SITE_NAME} is not liable for indirect, incidental, special or consequential damages, lost profits, lost revenue, or the independent actions or omissions of third-party creators or social media platforms. Except where prohibited by law, our total aggregate liability arising out of or relating to a specific campaign is limited to the management fees actually paid by you to {SITE_NAME} for that campaign.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">
              {hasGoverningLaw ? '8. Governing law and contact' : '8. Contact'}
            </h2>
            {hasGoverningLaw && (
              <p>
                These terms are governed by the laws of{' '}
                <span className="font-semibold text-[#1B2D4F]">{AGENCY_PLACEHOLDERS.governingLaw}</span>. If any signed client agreement conflicts with these website terms, the signed agreement controls.
              </p>
            )}
            <p>
              Questions about these terms can be sent to{' '}
              <a href={`mailto:${FOUNDER_EMAIL}`} className="text-[#1B2D4F] underline hover:text-[#3B5875]">
                {FOUNDER_EMAIL}
              </a>
              . Also review our{' '}
              <a
                href="/privacy"
                onClick={(e) => handleNav(e, 'privacy')}
                className="text-[#1B2D4F] underline hover:text-[#3B5875]"
              >
                privacy policy
              </a>
              .
            </p>
            {hasEffectiveDate && (
              <p className="text-xs text-[#3B5875] pt-2">
                Last updated: {AGENCY_PLACEHOLDERS.effectiveDate}.
              </p>
            )}
          </section>

          <div className="pt-4 border-t border-[#4A6B8A]/15 flex flex-wrap items-center justify-between gap-4">
            <a
              href="/"
              onClick={(e) => handleNav(e, 'home')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B2D4F] hover:text-[#3B5875]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to home</span>
            </a>
            <a
              href="/contact"
              onClick={(e) => handleNav(e, 'contact')}
              className="text-sm font-semibold text-[#1B2D4F] underline hover:text-[#3B5875]"
            >
              Contact {FOUNDER_NAME}
            </a>
          </div>
        </article>
      </div>
    </div>
  );
};
