import React, { useState, useEffect } from 'react';
import { PageType } from '../types';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Logo } from './Logo';
import { CTA_PRIMARY_LABEL } from '../data/agencyData';

interface NavbarProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageType; label: string; href: string }[] = [
    { id: 'home', label: 'Home', href: '#/' },
    { id: 'services', label: 'Services', href: '#/services' },
    { id: 'about', label: 'About', href: '#/about' },
    { id: 'contact', label: 'Contact', href: '#/contact' },
  ];

  const handleNavClick = (e: React.MouseEvent, page: PageType) => {
    e.preventDefault();
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#E8F0F7]/96 shadow-sm border-b border-[#4A6B8A]/18 py-2.5'
          : 'bg-[#E8F0F7]/90 border-b border-[#4A6B8A]/12 py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="#/"
          onClick={(e) => handleNavClick(e, 'home')}
          className="hover:opacity-90 transition-opacity flex items-center shrink-0"
          aria-label="Crystal Skys Media home"
        >
          <Logo height={38} layout="full" />
        </a>

        {/* Zone 2: Clean single-line text links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                  isActive
                    ? 'text-[#1B2D4F] border-[#D4A5B0]'
                    : 'text-[#1B2D4F]/80 border-transparent hover:text-[#1B2D4F] hover:border-[#A8C4D8]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#/contact"
            onClick={(e) => handleNavClick(e, 'contact')}
            className="cta-button !py-2.5 !px-4 !text-[13px] whitespace-nowrap shrink-0"
          >
            <span>{CTA_PRIMARY_LABEL}</span>
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden p-2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md text-[#1B2D4F] hover:bg-white/60"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#E8F0F7] border-b border-[#4A6B8A]/20 px-4 py-5 shadow-lg flex flex-col gap-3">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#1B2D4F] text-white'
                      : 'text-[#1B2D4F] hover:bg-white/70'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-[#4A6B8A]/15">
            <a
              href="#/contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="cta-button w-full text-center text-sm"
            >
              <span>{CTA_PRIMARY_LABEL}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
