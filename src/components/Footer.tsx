import React from 'react';
import { PageType } from '../types';
import { Linkedin, ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';
import { StarBackground } from './StarBackground';
import { FOUNDER_EMAIL, FOUNDER_NAME, LINKEDIN_URL, SITE_NAME } from '../data/agencyData';

interface FooterProps {
  onNavigate: (page: PageType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent, page: PageType) => {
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
          <div className="flex items-center">
            <Logo height={48} variant="light" layout="full" />
          </div>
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
                href="#/"
                onClick={(e) => handleNav(e, 'home')}
                className="hover:text-[#D4A5B0] transition-colors"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#/services"
                onClick={(e) => handleNav(e, 'services')}
                className="hover:text-[#D4A5B0] transition-colors"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#/about"
                onClick={(e) => handleNav(e, 'about')}
                className="hover:text-[#D4A5B0] transition-colors"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#/contact"
                onClick={(e) => handleNav(e, 'contact')}
                className="hover:text-[#D4A5B0] transition-colors"
              >
                Contact
              </a>
            </li>
            <li>
              <a
                href="#/privacy"
                onClick={(e) => handleNav(e, 'privacy')}
                className="hover:text-[#D4A5B0] transition-colors"
              >
                Privacy policy
              </a>
            </li>
          </ul>
        </div>

        {/* Inquiries */}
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

          {LINKEDIN_URL && (
            <div className="pt-2">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[#A8C4D8] hover:text-[#D4A5B0] transition-colors inline-flex items-center gap-1.5"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-8 mt-10 border-t border-[#A8C4D8]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#C5DCED]/80">
        <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
        <a
          href="#/privacy"
          onClick={(e) => handleNav(e, 'privacy')}
          className="hover:text-white transition-colors"
        >
          Privacy policy (draft)
        </a>
      </div>
    </footer>
  );
};
