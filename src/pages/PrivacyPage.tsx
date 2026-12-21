import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { FOUNDER_EMAIL, FOUNDER_NAME, SITE_NAME } from '../data/agencyData';
import { PageType } from '../types';
import { ArrowLeft } from 'lucide-react';

interface PrivacyPageProps {
  onNavigate: (page: PageType) => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col">
      <HeroSection
        timeOfDay="daylight"
        eyebrow="Legal · Draft for owner review"
        title="Privacy policy"
        subtitle="Draft policy outlining how information submitted through the Crystal Skys Media website is handled. This draft must be reviewed and finalized by the site owner before relying on it."
      />

      <div className="max-w-3xl w-full mx-auto px-5 sm:px-6 py-16 sm:py-20 space-y-10">
        <div className="rounded-xl bg-[#F6F0F2] border border-[#D4A5B0]/60 p-5 sm:p-6 text-sm text-[#1B2D4F]">
          <p className="font-semibold mb-1">Draft for owner review</p>
          <p className="text-[#283E5E] leading-relaxed">
            This privacy policy is a draft template prepared for {SITE_NAME}. Review every section—especially business address, jurisdiction, data retention periods, and third-party processors—and update it to match your actual practices.
          </p>
        </div>

        <article className="bg-white rounded-xl border border-[#4A6B8A]/18 p-6 sm:p-10 space-y-8 text-sm sm:text-base text-[#283E5E] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">
              1. Who we are
            </h2>
            <p>
              {SITE_NAME} is operated by {FOUNDER_NAME}. Questions about this policy can be sent to{' '}
              <a
                href={`mailto:${FOUNDER_EMAIL}`}
                className="text-[#1B2D4F] underline hover:text-[#4A6B8A]"
              >
                {FOUNDER_EMAIL}
              </a>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">
              2. Information you submit
            </h2>
            <p>
              When you use the contact form to request a creator shortlist or send an inquiry, we collect the details you enter: your name, work email, brand name, optional website link, platform and category selections, budget range and message.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">
              3. How form submissions are processed
            </h2>
            <p>
              Because this is a static website, contact form submissions are transmitted via Formspree to deliver your inquiry by email. Formspree processes submission data according to its own privacy policy. You can also write directly to{' '}
              <a
                href={`mailto:${FOUNDER_EMAIL}`}
                className="text-[#1B2D4F] underline hover:text-[#4A6B8A]"
              >
                {FOUNDER_EMAIL}
              </a>{' '}
              if you prefer not to use the form.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">
              4. How we use your information
            </h2>
            <p>
              We use the information you provide solely to respond to your inquiry, prepare your requested creator shortlist and communicate about potential partnerships. We do not sell or rent contact details to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">
              5. Cookies and analytics
            </h2>
            <p>
              This static site does not set advertising cookies or run third-party marketing trackers by default. [Owner to confirm whether hosting provider logs or future analytics tools apply.]
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">
              6. Data retention and deletion requests
            </h2>
            <p>
              [Owner to specify retention period.] To ask what information we hold from your inquiry or request deletion, email{' '}
              <a
                href={`mailto:${FOUNDER_EMAIL}`}
                className="text-[#1B2D4F] underline hover:text-[#4A6B8A]"
              >
                {FOUNDER_EMAIL}
              </a>
              .
            </p>
          </section>

          <div className="pt-4 border-t border-[#4A6B8A]/15">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B2D4F] hover:text-[#4A6B8A] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to home</span>
            </button>
          </div>
        </article>
      </div>
    </div>
  );
};
