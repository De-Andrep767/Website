import React from 'react';
import { PageType } from '../types';
import { Linkedin, ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';
import { StarBackground } from './StarBackground';
import { BookCallLink } from './BookCallLink';
import { FOUNDER_EMAIL, FOUNDER_NAME, LINKEDIN_URL, SITE_NAME } from '../data/agencyData';

interface FooterProps {
  onNavigate: (page: PageType) => void;
}

const FooterInner: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent, page: PageType) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="relative z-10 overflow-hidden bg-[#1B2D4F] text-white pt-16 pb-10 px-5 sm:px-6 lg:px-10">
      <StarBackground
        variant="footer"
        timeOfDay="night"
        density={30}
        className="absolute inset-0 z-0 opacity-75"
      />
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Brand & Mission */}
        <div className="md:col-span-5 space-y-4">
          <a
            href="/"
            onClick={(e) => handleNav(e, 'home')}
            aria-label="Crystal Skys Media home"
            className="inline-flex items-center hover:opacity-90 transition-opacity"
          >
            <Logo height={64} variant="light" layout="full" />
          </a>
          <p className="text-sm text-[#C5DCED] leading-relaxed max-w-sm">
            Brand-side influencer marketing for lifestyle, travel, beauty and fashion brands on YouTube and TikTok.
          </p>
          <p className="text-xs text-[#A8C4D8]">
            Founder-operated by {FOUNDER_NAME}
          </p>
        </div>

        {/* Navigation */}
        <div className="md:col-span-3 space-y-3">
          <p className="text-xs font-semibold tracking-wider text-[#A8C4D8]">
            Site
          </p>
          <ul className="space-y-2.5 text-sm text-[#E8F0F7]/90">
            <li>
              <a
                href="/"
                onClick={(e) => handleNav(e, 'home')}
                className="hover:text-[#D4A5B0] transition-colors"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="/services"
                onClick={(e) => handleNav(e, 'services')}
                className="hover:text-[#D4A5B0] transition-colors"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="/about"
                onClick={(e) => handleNav(e, 'about')}
                className="hover:text-[#D4A5B0] transition-colors"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="/contact"
                onClick={(e) => handleNav(e, 'contact')}
                className="hover:text-[#D4A5B0] transition-colors"
              >
                Contact
              </a>
            </li>
            <li>
              <a
                href="/privacy"
                onClick={(e) => handleNav(e, 'privacy')}
                className="hover:text-[#D4A5B0] transition-colors"
              >
                Privacy policy
              </a>
            </li>
            <li>
              <a
                href="/terms"
                onClick={(e) => handleNav(e, 'terms')}
                className="hover:text-[#D4A5B0] transition-colors"
              >
                Terms of service
              </a>
            </li>
          </ul>
        </div>

        {/* Inquiries & Social */}
        <div className="md:col-span-4 space-y-3">
          <p className="text-xs font-semibold tracking-wider text-[#A8C4D8]">
            Direct contact
          </p>
          <a
            href={`mailto:${FOUNDER_EMAIL}`}
            className="text-base font-semibold text-white hover:text-[#D4A5B0] transition-colors break-all block"
          >
            {FOUNDER_EMAIL}
          </a>
          <p className="text-sm text-[#C5DCED]/90 leading-relaxed">
            Every inquiry goes directly to {FOUNDER_NAME}.
          </p>

          <div className="pt-2 flex flex-col items-start gap-2.5">
            {LINKEDIN_URL && (
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[#C5DCED] hover:text-[#D4A5B0] transition-colors inline-flex items-center gap-1.5"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            <BookCallLink variant="footer" />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-8 mt-10 border-t border-[#A8C4D8]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#C5DCED]/90">
        <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-5">
          <a
            href="/privacy"
            onClick={(e) => handleNav(e, 'privacy')}
            className="hover:text-white transition-colors"
          >
            Privacy policy
          </a>
          <a
            href="/terms"
            onClick={(e) => handleNav(e, 'terms')}
            className="hover:text-white transition-colors"
          >
            Terms of service
          </a>
        </div>
      </div>
    </footer>
  );
};

export const Footer = React.memo(FooterInner);
