import React, { useEffect, useRef, useState } from 'react';
import { HeroSection } from '../components/HeroSection';
import { BookCallLink } from '../components/BookCallLink';
import { PageType, PresetStrategy } from '../types';
import {
  AGENCY_PLACEHOLDERS,
  BOOKING_URL,
  CTA_PRIMARY_LABEL,
  FAQS,
  FOUNDER_EMAIL,
  FOUNDER_NAME,
  isPlaceholder,
} from '../data/agencyData';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Mail,
  Send,
} from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: PageType) => void;
  presetData?: PresetStrategy | null;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate, presetData }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    brandName: '',
    website: '',
    primaryPlatform: presetData?.platform || '',
    category: presetData?.category || '',
    monthlyBudget: presetData?.budget || '',
    targetGeography: '',
    launchTimeline: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const faqButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Keep form fields synced only when user explicitly sends a preset from the planner
  useEffect(() => {
    if (!presetData) return;
    setFormData((prev) => ({
      ...prev,
      primaryPlatform: presetData.platform || prev.primaryPlatform,
      category: presetData.category || prev.category,
      monthlyBudget: presetData.budget || prev.monthlyBudget,
    }));
  }, [presetData]);

  // Preserve live Formspree fallback ID 'xeakrzpy' unless overridden by env var
  const formspreeId = (import.meta.env.VITE_FORMSPREE_ID || 'xeakrzpy').trim();

  const handleFaqKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const lastIndex = FAQS.length - 1;
    let targetIndex: number | null = null;
    if (e.key === 'ArrowDown') {
      targetIndex = idx === lastIndex ? 0 : idx + 1;
    } else if (e.key === 'ArrowUp') {
      targetIndex = idx === 0 ? lastIndex : idx - 1;
    } else if (e.key === 'Home') {
      targetIndex = 0;
    } else if (e.key === 'End') {
      targetIndex = lastIndex;
    }
    if (targetIndex !== null) {
      e.preventDefault();
      faqButtonRefs.current[targetIndex]?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!formspreeId) {
      setSubmitted(false);
      setSubmitError(
        'The contact form is not configured yet (missing VITE_FORMSPREE_ID). Please email your request directly below.'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          brandName: formData.brandName,
          website: formData.website,
          primaryPlatform: formData.primaryPlatform,
          category: formData.category,
          monthlyBudget: formData.monthlyBudget,
          targetGeography: formData.targetGeography,
          launchTimeline: formData.launchTimeline,
          message: formData.message,
        }),
      });

      if (!response.ok) {
        let errorMessage = 'Your message could not be sent right now.';
        try {
          const payload = await response.json();
          if (payload?.errors?.length) {
            errorMessage = payload.errors
              .map((err: { message?: string }) => err.message)
              .filter(Boolean)
              .join(' ');
          }
        } catch {
          // Keep default error message
        }
        setSubmitted(false);
        setSubmitError(errorMessage);
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitted(false);
      setSubmitError(
        'We could not reach the form service. Please check your connection or email us directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const hasReplyTime = !isPlaceholder(AGENCY_PLACEHOLDERS.replyTime);
  const hasShortlistTurnaround = !isPlaceholder(AGENCY_PLACEHOLDERS.shortlistTurnaround);

  return (
    <div className="flex flex-col">
      {/* Night Hero with light text */}
      <HeroSection
        timeOfDay="night"
        eyebrow="Contact"
        title="Request a free 5-creator shortlist"
        subtitle="Share a few details about your brand and goals. Every inquiry goes directly to founder De-André Phillip by email, with no obligation."
        note={hasReplyTime ? `Expected reply time: ${AGENCY_PLACEHOLDERS.replyTime}` : undefined}
      />

      <div className="max-w-7xl w-full mx-auto px-5 sm:px-6 lg:px-10 py-14 sm:py-20 space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Form */}
          <div className="lg:col-span-7 bg-white rounded-xl p-6 sm:p-10 border border-[#4A6B8A]/18 shadow-sm space-y-6">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold tracking-wider text-[#3B5875]">
                Shortlist request
              </p>
              <h2 className="font-heading font-bold text-2xl text-[#1B2D4F]">
                Tell us about your brand
              </h2>
              <p className="text-xs sm:text-sm text-[#3B5875]">
                Fields marked with * are required.
                {hasReplyTime && (
                  <>
                    {' '}Expected reply time:{' '}
                    <strong className="text-[#1B2D4F]">{AGENCY_PLACEHOLDERS.replyTime}</strong>.
                  </>
                )}
              </p>
            </div>

            {presetData && !submitted && (
              <div className="p-4 rounded-lg bg-[#E8F0F7] border border-[#4A6B8A]/20 text-xs sm:text-sm text-[#1B2D4F]">
                <span className="font-semibold">Pre-filled from planner:</span>{' '}
                {presetData.platform} · {presetData.category} · {presetData.budget}
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="p-4 rounded-lg bg-[#F8ECEF] border border-[#D4A5B0] text-sm text-[#1B2D4F] flex items-start gap-3"
              >
                <AlertCircle className="w-5 h-5 text-[#8B3A4D] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1.5">
                  <p className="font-semibold text-[#1B2D4F]">Unable to send via the form</p>
                  <p className="text-[#283E5E] leading-relaxed">{submitError}</p>
                  <p className="text-[#1B2D4F]">
                    Email directly:{' '}
                    <a
                      href={`mailto:${FOUNDER_EMAIL}`}
                      className="font-semibold underline hover:text-[#3B5875] break-all"
                    >
                      {FOUNDER_EMAIL}
                    </a>
                  </p>
                </div>
              </div>
            )}

            {submitted ? (
              <div className="p-8 rounded-xl bg-[#1B2D4F] text-white text-center space-y-4">
                <CheckCircle2 className="w-11 h-11 text-[#D4A5B0] mx-auto" aria-hidden="true" />
                <h3 className="font-heading font-bold text-xl">
                  Request sent
                </h3>
                <p className="text-sm text-[#E8F0F7]/92 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. Your inquiry for{' '}
                  <strong>{formData.brandName || 'your brand'}</strong> was submitted and{' '}
                  {FOUNDER_NAME} will reply to <strong>{formData.email}</strong>
                  {hasReplyTime ? ` (${AGENCY_PLACEHOLDERS.replyTime})` : ''}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setSubmitError(null);
                  }}
                  className="text-sm text-[#C5DCED] underline hover:text-white cursor-pointer"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#1B2D4F]"
                    >
                      Your name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#4A6B8A]/35 bg-[#F4F8FB] text-sm text-[#1B2D4F] placeholder:text-[#4A6B8A] focus:outline-none focus:border-[#1B2D4F] focus:bg-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#1B2D4F]"
                    >
                      Work email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#4A6B8A]/35 bg-[#F4F8FB] text-sm text-[#1B2D4F] placeholder:text-[#4A6B8A] focus:outline-none focus:border-[#1B2D4F] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-brand"
                      className="block text-xs font-semibold text-[#1B2D4F]"
                    >
                      Brand name *
                    </label>
                    <input
                      id="contact-brand"
                      name="brandName"
                      type="text"
                      required
                      placeholder="Your brand name"
                      value={formData.brandName}
                      onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#4A6B8A]/35 bg-[#F4F8FB] text-sm text-[#1B2D4F] placeholder:text-[#4A6B8A] focus:outline-none focus:border-[#1B2D4F] focus:bg-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-website"
                      className="block text-xs font-semibold text-[#1B2D4F]"
                    >
                      Website or social link
                    </label>
                    <input
                      id="contact-website"
                      name="website"
                      type="url"
                      placeholder="https://yourbrand.com"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#4A6B8A]/35 bg-[#F4F8FB] text-sm text-[#1B2D4F] placeholder:text-[#4A6B8A] focus:outline-none focus:border-[#1B2D4F] focus:bg-white"
                    />
                  </div>
                </div>

                {/* No preselected defaults — users choose actively */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-platform"
                      className="block text-xs font-semibold text-[#1B2D4F]"
                    >
                      Platform focus
                    </label>
                    <select
                      id="contact-platform"
                      name="primaryPlatform"
                      value={formData.primaryPlatform}
                      onChange={(e) =>
                        setFormData({ ...formData, primaryPlatform: e.target.value })
                      }
                      className={`w-full px-3 py-2.5 rounded-md border border-[#4A6B8A]/35 bg-[#F4F8FB] text-sm focus:outline-none focus:border-[#1B2D4F] focus:bg-white ${
                        formData.primaryPlatform ? 'text-[#1B2D4F]' : 'text-[#3B5875]'
                      }`}
                    >
                      <option value="">Select…</option>
                      <option value="YouTube">YouTube</option>
                      <option value="TikTok">TikTok</option>
                      <option value="Both">YouTube & TikTok</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-category"
                      className="block text-xs font-semibold text-[#1B2D4F]"
                    >
                      Category
                    </label>
                    <select
                      id="contact-category"
                      name="category"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className={`w-full px-3 py-2.5 rounded-md border border-[#4A6B8A]/35 bg-[#F4F8FB] text-sm focus:outline-none focus:border-[#1B2D4F] focus:bg-white ${
                        formData.category ? 'text-[#1B2D4F]' : 'text-[#3B5875]'
                      }`}
                    >
                      <option value="">Select…</option>
                      <option value="Lifestyle">Lifestyle</option>
                      <option value="Travel">Travel</option>
                      <option value="Beauty">Beauty</option>
                      <option value="Fashion">Fashion</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-budget"
                      className="block text-xs font-semibold text-[#1B2D4F]"
                    >
                      Budget range
                    </label>
                    <select
                      id="contact-budget"
                      name="monthlyBudget"
                      value={formData.monthlyBudget}
                      onChange={(e) =>
                        setFormData({ ...formData, monthlyBudget: e.target.value })
                      }
                      className={`w-full px-3 py-2.5 rounded-md border border-[#4A6B8A]/35 bg-[#F4F8FB] text-sm focus:outline-none focus:border-[#1B2D4F] focus:bg-white ${
                        formData.monthlyBudget ? 'text-[#1B2D4F]' : 'text-[#3B5875]'
                      }`}
                    >
                      <option value="">Select…</option>
                      <option value="$5k-$15k">$5,000 – $15,000</option>
                      <option value="$15k-$30k">$15,000 – $30,000</option>
                      <option value="$30k+">$30,000+</option>
                      <option value="Not sure yet">Not sure yet</option>
                    </select>
                  </div>
                </div>

                {/* New fields: Target geography & Launch timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-geography"
                      className="block text-xs font-semibold text-[#1B2D4F]"
                    >
                      Target geography
                    </label>
                    <input
                      id="contact-geography"
                      name="targetGeography"
                      type="text"
                      placeholder="e.g. United States, UK, Canada"
                      value={formData.targetGeography}
                      onChange={(e) =>
                        setFormData({ ...formData, targetGeography: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#4A6B8A]/35 bg-[#F4F8FB] text-sm text-[#1B2D4F] placeholder:text-[#4A6B8A] focus:outline-none focus:border-[#1B2D4F] focus:bg-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-timeline"
                      className="block text-xs font-semibold text-[#1B2D4F]"
                    >
                      Launch timeline
                    </label>
                    <input
                      id="contact-timeline"
                      name="launchTimeline"
                      type="text"
                      placeholder="e.g. Next month, Q2, flexible"
                      value={formData.launchTimeline}
                      onChange={(e) =>
                        setFormData({ ...formData, launchTimeline: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#4A6B8A]/35 bg-[#F4F8FB] text-sm text-[#1B2D4F] placeholder:text-[#4A6B8A] focus:outline-none focus:border-[#1B2D4F] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#1B2D4F]"
                  >
                    Goals or product notes
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Share your product, target customer or the types of creators you want to explore."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#4A6B8A]/35 bg-[#F4F8FB] text-sm text-[#1B2D4F] placeholder:text-[#4A6B8A] focus:outline-none focus:border-[#1B2D4F] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="cta-button w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span>{isSubmitting ? 'Sending request…' : CTA_PRIMARY_LABEL}</span>
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <p className="text-xs text-[#3B5875] text-center">
                  Submissions are delivered via Formspree. See our{' '}
                  <a
                    href="/privacy"
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
                        return;
                      }
                      e.preventDefault();
                      onNavigate('privacy');
                    }}
                    className="underline text-[#1B2D4F] hover:text-[#3B5875]"
                  >
                    privacy policy
                  </a>{' '}
                  and{' '}
                  <a
                    href="/terms"
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
                        return;
                      }
                      e.preventDefault();
                      onNavigate('terms');
                    }}
                    className="underline text-[#1B2D4F] hover:text-[#3B5875]"
                  >
                    terms of service
                  </a>
                  .
                </p>
              </form>
            )}
          </div>

          {/* Direct info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#1B2D4F] text-white rounded-xl p-7 sm:p-8 space-y-5">
              <p className="text-xs font-semibold tracking-wider text-[#E2BCC6]">
                Direct email
              </p>
              <h3 className="font-heading font-bold text-2xl text-white">
                Write to {FOUNDER_NAME}
              </h3>
              <p className="text-sm text-[#E8F0F7]/92 leading-relaxed">
                Prefer email? Send your product link, target geography, goals and rough budget range directly.
                {hasReplyTime ? ` Expected reply time: ${AGENCY_PLACEHOLDERS.replyTime}.` : ''}
              </p>
              <a
                href={`mailto:${FOUNDER_EMAIL}`}
                className="p-4 rounded-lg bg-white/8 border border-white/15 flex items-center gap-3 hover:bg-white/14 transition-colors"
              >
                <Mail className="w-5 h-5 text-[#E2BCC6] shrink-0" aria-hidden="true" />
                <span className="text-sm sm:text-base font-semibold text-white break-all">
                  {FOUNDER_EMAIL}
                </span>
              </a>
              {!isPlaceholder(BOOKING_URL) && (
                <div className="pt-1">
                  <BookCallLink variant="dark-bg" className="w-full" />
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-7 border border-[#4A6B8A]/18 space-y-3">
              <h3 className="font-heading font-bold text-base text-[#1B2D4F]">
                What happens next
              </h3>
              <ul className="space-y-2.5 text-sm text-[#283E5E]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#3B5875] shrink-0 mt-1" aria-hidden="true" />
                  <span>We review your brand, audience and category fit personally.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#3B5875] shrink-0 mt-1" aria-hidden="true" />
                  <span>
                    We research five relevant YouTube or TikTok creators
                    {hasShortlistTurnaround ? ` (${AGENCY_PLACEHOLDERS.shortlistTurnaround})` : ''}.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#3B5875] shrink-0 mt-1" aria-hidden="true" />
                  <span>We send back clear notes with no obligation to book a campaign.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Keyboard-accessible FAQs */}
        <section className="space-y-8" aria-labelledby="faq-heading">
          <div className="border-b border-[#4A6B8A]/18 pb-4 space-y-1.5">
            <p className="text-xs font-semibold tracking-wider text-[#3B5875]">
              Common questions
            </p>
            <h2
              id="faq-heading"
              className="font-heading font-bold text-2xl sm:text-3xl text-[#1B2D4F]"
            >
              Frequently asked questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              const buttonId = `faq-button-${idx}`;
              const panelId = `faq-panel-${idx}`;
              return (
                <div
                  key={faq.question}
                  className="bg-white rounded-xl border border-[#4A6B8A]/18 overflow-hidden"
                >
                  <h3>
                    <button
                      ref={(el) => {
                        faqButtonRefs.current[idx] = el;
                      }}
                      id={buttonId}
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      onKeyDown={(e) => handleFaqKeyDown(e, idx)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#F4F8FB] transition-colors"
                    >
                      <span className="font-heading font-semibold text-sm sm:text-base text-[#1B2D4F]">
                        {faq.question}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#3B5875] shrink-0" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#3B5875] shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-sm text-[#283E5E] leading-relaxed border-t border-[#4A6B8A]/12"
                  >
                    <p className="pt-4">{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
