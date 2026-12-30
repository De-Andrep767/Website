import React from 'react';
import { Calendar, ArrowUpRight } from 'lucide-react';
import { BOOKING_URL, CTA_BOOK_CALL_LABEL, isPlaceholder } from '../data/agencyData';

interface BookCallLinkProps {
  variant?: 'header' | 'light-bg' | 'dark-bg' | 'footer';
  className?: string;
}

export const BookCallLink: React.FC<BookCallLinkProps> = ({
  variant = 'light-bg',
  className = '',
}) => {
  // Hide the Book a call button/link entirely until a real URL is provided.
  if (isPlaceholder(BOOKING_URL)) {
    return null;
  }

  const variantClasses: Record<NonNullable<BookCallLinkProps['variant']>, string> = {
    header:
      'text-[13px] font-medium text-[#1B2D4F] hover:text-[#314A6B] underline underline-offset-4 decoration-[#4A6B8A]/50 hover:decoration-[#1B2D4F] whitespace-nowrap shrink-0 inline-flex items-center gap-1',
    'light-bg': 'cta-button-secondary',
    'dark-bg': 'cta-button-ghost-light',
    footer:
      'text-sm font-medium text-[#C5DCED] hover:text-[#D4A5B0] transition-colors inline-flex items-center gap-1.5',
  };

  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${variantClasses[variant]} ${className}`}
    >
      {variant !== 'header' && <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />}
      <span>{CTA_BOOK_CALL_LABEL}</span>
      {variant === 'footer' && <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
    </a>
  );
};
