import React from 'react';
import { ArrowRight, Home, Briefcase, Mail } from 'lucide-react';
import { Logo } from '../components/Logo';
import { StarBackground } from '../components/StarBackground';
import { CTA_PRIMARY_LABEL } from '../data/agencyData';
import { PageType } from '../types';

interface NotFoundPageProps {
  onNavigate: (page: PageType) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent, page: PageType) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <section className="relative min-h-[78vh] pt-32 pb-20 px-5 sm:px-6 flex items-center justify-center overflow-hidden">
      <StarBackground timeOfDay="dawn" density={42} className="absolute inset-0 z-0" />

      <div className="relative z-10 max-w-2xl w-full bg-white/92 rounded-2xl border border-[#4A6B8A]/20 p-8 sm:p-12 text-center shadow-sm space-y-6">
        <div className="flex justify-center">
          <Logo height={76} layout="full" />
        </div>

        <p className="font-heading font-extrabold text-5xl sm:text-6xl text-[#1B2D4F] tracking-tight">
          404
        </p>

        <div className="space-y-2">
          <h1 className="font-heading font-bold text-2xl sm:text-3xl text-[#1B2D4F]">
            We could not find that page
          </h1>
          <p className="text-sm sm:text-base text-[#283E5E] max-w-md mx-auto leading-relaxed">
            The link may have moved or been mistyped. Head back to one of the main pages below.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <a
            href="/"
            onClick={(e) => handleNav(e, 'home')}
            className="cta-button-secondary w-full text-sm"
          >
            <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Home</span>
          </a>
          <a
            href="/services"
            onClick={(e) => handleNav(e, 'services')}
            className="cta-button-secondary w-full text-sm"
          >
            <Briefcase className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Services</span>
          </a>
          <a
            href="/contact"
            onClick={(e) => handleNav(e, 'contact')}
            className="cta-button w-full text-sm"
          >
            <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Contact</span>
          </a>
        </div>

        <div className="pt-4 border-t border-[#4A6B8A]/15">
          <a
            href="/contact"
            onClick={(e) => handleNav(e, 'contact')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B2D4F] hover:text-[#3B5875]"
          >
            <span>{CTA_PRIMARY_LABEL}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
