import React from 'react';
import { PageType } from '../types';
import { Mail, Linkedin, ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';

interface FooterProps {
  onNavigate: (page: PageType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (page: PageType) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1B2D4F] text-white pt-20 pb-12 px-6 lg:px-10 relative overflow-hidden">
      {/* Huge Watermark Logo matching template */}
      <div className="footer-logo text-center select-none opacity-[0.05] tracking-tight">
        CRYSTAL SKYS
      </div>

      <div className="max-w-7xl mx-auto border-t border-[#A8C4D8]/20 pt-10 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Brand & Mission */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <Logo height={48} variant="light" layout="full" />
          </div>
          <p className="text-sm text-[#A8C4D8] leading-relaxed max-w-sm font-light">
            Bridging the gap between premium lifestyle, travel, beauty, and fashion brands and high-impact creators with crystalline transparency.
          </p>
          <div className="text-xs text-[#B8A5C8] font-medium pt-1">
            Founder-Operated • De-André Phillip
          </div>
        </div>

        {/* Navigation */}
        <div className="md:col-span-3 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#A8C4D8]">
            Navigation
          </p>
          <ul className="space-y-2 text-xs font-medium uppercase tracking-wider text-white/80">
            <li>
              <button
                onClick={() => handleNav('home')}
                className="hover:text-[#D4A5B0] transition-colors"
              >
                Home
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNav('services')}
                className="hover:text-[#D4A5B0] transition-colors"
              >
                Capabilities
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNav('about')}
                className="hover:text-[#D4A5B0] transition-colors"
              >
                Philosophy
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNav('contact')}
                className="hover:text-[#D4A5B0] transition-colors"
              >
                Contact
              </button>
            </li>
          </ul>
        </div>

        {/* General Inquiries */}
        <div className="md:col-span-4 space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#A8C4D8]">
            General Inquiries
          </p>
          <a
            href="mailto:deandre@crystalskysmedia.com"
            className="text-base font-semibold text-white hover:text-[#D4A5B0] transition-colors block"
          >
            deandre@crystalskysmedia.com
          </a>
          <p className="text-xs text-[#A8C4D8]/80 leading-relaxed font-light">
            De-André Phillip reads and responds to every brand inquiry personally within 24 hours.
          </p>

          <div className="pt-2 flex items-center gap-4">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-[#A8C4D8] hover:text-[#D4A5B0] transition-colors inline-flex items-center gap-1.5"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn Profile</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-10 mt-10 border-t border-[#A8C4D8]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8C4D8]/70">
        <p>© {new Date().getFullYear()} Crystal Skys Media. All Facets Reserved.</p>
        <p className="text-[11px] uppercase tracking-wider text-[#B8A5C8]">
          Honesty Over Hype • Direct Founder Accountability
        </p>
      </div>
    </footer>
  );
};
