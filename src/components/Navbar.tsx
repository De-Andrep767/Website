import React, { useState, useEffect } from 'react';
import { PageType } from '../types';
import { Menu, X, ArrowUpRight, Compass } from 'lucide-react';
import { Logo } from './Logo';

interface NavbarProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageType; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Capabilities' },
    { id: 'about', label: 'Philosophy' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (page: PageType) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#E8F0F7]/90 backdrop-blur-md shadow-sm border-b border-[#4A6B8A]/15 py-4'
          : 'bg-[#E8F0F7]/80 backdrop-blur-sm border-b border-[#4A6B8A]/10 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
        {/* Logo matching uploaded brand identity */}
        <button
          onClick={() => handleNavClick('home')}
          className="hover:opacity-90 transition-opacity focus:outline-none flex items-center"
          aria-label="Crystal Skys Media Home"
        >
          <Logo height={42} layout="full" />
        </button>

        {/* Desktop Links matching template styling */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-xs font-semibold uppercase tracking-wider transition-colors relative py-1 ${
                  isActive
                    ? 'text-[#1B2D4F] border-b-2 border-[#D4A5B0]'
                    : 'text-[#1B2D4F]/80 hover:text-[#D4A5B0]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => handleNavClick('contact')}
            className="cta-button !py-2 !px-4 text-[11px] font-bold"
          >
            <span>Secure Your Ascent</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#1B2D4F] hover:text-[#D4A5B0] focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#E8F0F7] border-b border-[#4A6B8A]/20 px-6 py-6 shadow-xl flex flex-col gap-4 animate-in fade-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-[#1B2D4F] text-white'
                      : 'text-[#1B2D4F] hover:bg-white/60'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-[#4A6B8A]/15 flex flex-col gap-3">
            <button
              onClick={() => handleNavClick('contact')}
              className="cta-button w-full text-center text-xs font-bold"
            >
              Secure Your Ascent
            </button>
            <p className="text-center text-[11px] text-[#4A6B8A] font-medium">
              Direct Founder Access • De-André Phillip
            </p>
          </div>
        </div>
      )}
    </header>
  );
};
