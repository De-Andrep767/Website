import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { FOUNDER_EMAIL, FOUNDER_NAME } from '../data/agencyData';
import { PageType } from '../types';
import { ArrowLeft } from 'lucide-react';

interface PrivacyPageProps {
  onNavigate: (page: PageType) => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent, page: PageType) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <div className="flex flex-col">
      <HeroSection
        timeOfDay="daylight"
        eyebrow="Legal"
        title="Privacy policy"
        subtitle="What we collect through this website, how Formspree and hosting services process it, how long we keep it, and the choices you have."
      />

      <div className="max-w-3xl w-full mx-auto px-5 sm:px-6 py-16 sm:py-20 space-y-10">
        <article className="bg-white rounded-xl border border-[#4A6B8A]/18 p-6 sm:p-10 space-y-8 text-sm sm:text-base text-[#283E5E] leading-relaxed">
          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">1. Who we are</h2>
            <p>
              Crystal Skys Media is run by {FOUNDER_NAME}. We decide how the information described here is used. For any privacy question or request, email{' '}
              <a href={`mailto:${FOUNDER_EMAIL}`} className="text-[#1B2D4F] underline hover:text-[#3B5875]">
                {FOUNDER_EMAIL}
              </a>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">2. What we collect</h2>
            <p>
              If you submit the contact form, we collect your name, work email, brand name, website or social link (if provided), platform focus, category, budget range, target geography, launch timeline, and any goals or notes you write. If you email us directly, we receive your email address and whatever you include.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">3. Why we use it</h2>
            <p>
              We use your information to answer your inquiry, prepare your free 5-creator shortlist, discuss working together, and keep track of our conversations. We rely on your request and our legitimate interest in responding to business inquiries. We do not sell, rent or trade your personal information.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">4. Formspree form processing & other services</h2>
            <p>
              <strong>Formspree:</strong> Contact form submissions on this website are transmitted directly to and processed by Formspree (formspree.io), which routes your message to our inbox and stores submission logs in accordance with Formspree’s own privacy policy and security practices. If you prefer not to use Formspree, you may email{' '}
              <a href={`mailto:${FOUNDER_EMAIL}`} className="text-[#1B2D4F] underline hover:text-[#3B5875]">
                {FOUNDER_EMAIL}
              </a>{' '}
              directly.
            </p>
            <p>
              <strong>Email & inquiry management:</strong> Zoho Mail handles our email. We keep inquiry records in a spreadsheet or customer management tool, and use AI tools, such as Hermes, to help organise inquiries, research and draft replies.
            </p>
            <p>
              <strong>Hosting & fonts:</strong> GitHub Pages hosts this website and Google Fonts supplies its typefaces. Both receive standard technical information, such as your IP address and browser details, when your browser loads the site. These providers have their own privacy policies.
            </p>
            <p>
              We work internationally, and these services may process information outside your country, including in the United States.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">5. Analytics, cookies and tracking</h2>
            <p>
              We do not use advertising cookies, cross-site tracking pixels, or third-party behavioral analytics tools (such as Google Analytics) on this website. Your browser may store basic technical requests cached by your device or our hosting provider to deliver the site reliably.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">6. Data retention</h2>
            <p>
              If an inquiry does not lead to us working together, we delete it from our email and inquiry records within 6 months of our last contact (and remove it from Formspree submission history during routine cleanup or earlier upon request). If you become a client, we retain the information while we work together and afterwards as long as needed for legal, tax, accounting and contract records.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">7. Your choices and rights</h2>
            <p>
              Depending on where you live (including under GDPR, UK GDPR, or applicable US state privacy laws), you may have the right to:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Request access to a copy of the personal information we hold about you.</li>
              <li>Ask us to correct inaccurate or incomplete details.</li>
              <li>Ask us to delete your inquiry details or stop contacting you.</li>
              <li>Object to or restrict certain uses of your information.</li>
              <li>Lodge a complaint with your local data protection authority.</li>
            </ul>
            <p>
              To exercise any of these rights, email{' '}
              <a href={`mailto:${FOUNDER_EMAIL}`} className="text-[#1B2D4F] underline hover:text-[#3B5875]">
                {FOUNDER_EMAIL}
              </a>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#1B2D4F]">8. Changes to this policy</h2>
            <p>
              We will update this page when our practices change. Last updated: 29 December 2026.
            </p>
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
              href="/terms"
              onClick={(e) => handleNav(e, 'terms')}
              className="text-sm font-semibold text-[#1B2D4F] underline hover:text-[#3B5875]"
            >
              Terms of service
            </a>
          </div>
        </article>
      </div>
    </div>
  );
};
