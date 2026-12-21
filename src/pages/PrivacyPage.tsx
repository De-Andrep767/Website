import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { FOUNDER_EMAIL, FOUNDER_NAME } from '../data/agencyData';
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
        eyebrow="Legal"
        title="Privacy policy"
        subtitle="What we collect through this website, why, and the choices you have."
      />

      <div className="max-w-3xl w-full mx-auto px-5 sm:px-6 py-16 sm:py-20 space-y-10">
        <article className="bg-white rounded-xl border border-[#4A6B8A]/18 p-6 sm:p-10 space-y-8 text-sm sm:text-base text-[#283E5E] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">1. Who we are</h2>
            <p>Crystal Skys Media is run by {FOUNDER_NAME}. We decide how the information described here is used. For any privacy question or request, email <a href={`mailto:${FOUNDER_EMAIL}`} className="text-[#1B2D4F] underline">{FOUNDER_EMAIL}</a>.</p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">2. What we collect</h2>
            <p>If you use the contact form, we collect your name, work email, brand name, website link if you add one, platform, category and budget choices, and your message. If you email us, we receive your email address and whatever you include.</p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">3. Why we use it</h2>
            <p>We use it to answer your inquiry, prepare your creator shortlist, discuss working together and keep track of our conversations. We rely on your request and our legitimate interest in responding to business inquiries. We do not sell or rent your information.</p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">4. Services that handle it</h2>
            <p>Formspree delivers contact form messages. Zoho Mail handles our email. We keep inquiry records in a spreadsheet or customer management tool, and use AI tools, such as Hermes, to help organise inquiries, research and draft replies.</p>
            <p>GitHub Pages hosts this website and Google Fonts supplies its typefaces. Both receive technical information, such as your IP address, when your browser loads the site. These providers have their own privacy policies.</p>
            <p>We work internationally, and these services may process information outside your country, including in the United States.</p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">5. Cookies and tracking</h2>
            <p>We do not use advertising cookies or analytics trackers on this website.</p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">6. How long we keep it</h2>
            <p>If an inquiry does not lead to us working together, we delete it within 6 months of our last contact. If you become a client, we keep the information while we work together and afterwards as long as needed for legal, tax and contract records.</p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">7. Your choices and rights</h2>
            <p>You can ask to see, correct or delete your information, or ask us to stop using it or contacting you. Depending on where you live, you may have other rights, including complaining to your data protection authority. Email <a href={`mailto:${FOUNDER_EMAIL}`} className="text-[#1B2D4F] underline">{FOUNDER_EMAIL}</a>.</p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">8. Changes to this policy</h2>
            <p>We will update this page when our practices change. Last updated: 21 December 2026.</p>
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
