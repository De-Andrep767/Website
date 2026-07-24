import React, { useState } from 'react';
import { HeroSection } from '../components/HeroSection';
import { PageType } from '../types';
import { Mail, CheckCircle2, Send, ArrowRight, ShieldCheck, ChevronDown, ChevronUp } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: PageType) => void;
  presetData?: { platform: string; category: string; budget: string } | null;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate, presetData }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    brandName: '',
    website: '',
    primaryPlatform: presetData?.platform || 'YouTube',
    category: presetData?.category || 'Lifestyle',
    monthlyBudget: presetData?.budget || '$15k-$30k',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const faqs = [
    {
      q: 'WHO REVIEWS AND RESPONDS TO INQUIRIES?',
      a: 'Every inquiry is received and read directly by founder De-André Phillip. You will receive a personalized response within 24 business hours.',
    },
    {
      q: 'WHAT IS YOUR MINIMUM ENGAGEMENT BUDGET?',
      a: 'We work with brands starting at $5,000 per campaign test phase up to multi-month $50,000+ creator retainers across YouTube and TikTok.',
    },
    {
      q: 'HOW DO YOU VET CREATORS FOR BRAND SAFETY?',
      a: 'We conduct manual 12-month comment sentiment audits, view-to-subscriber ratio checks, and historical content screening to ensure 100% brand safety.',
    },
    {
      q: 'HOW DOES PRICING WORK?',
      a: 'We charge flat, transparent service management fees with zero creator markup fees. All creator rates are passed through directly with proof of invoices.',
    },
  ];

  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <HeroSection
        timeOfDay="night"
        eyebrow="DIRECT FOUNDER LINE"
        title={
          <span>
            INITIATE DIRECT<br />
            <span className="text-[#A8C4D8]">INQUIRY</span>
          </span>
        }
        subtitle="Every inquiry goes directly to founder De-André Phillip. No junior sales gatekeepers, no automated forms."
        badgeText="Direct Response Within 24 Business Hours"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-24 -mt-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Form Side */}
          <div className="lg:col-span-7 bg-white rounded-xl p-8 sm:p-10 border border-[#4A6B8A]/20 shadow-lg space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[3px] text-[#4A6B8A] mb-1">
                CONTACT DE-ANDRÉ PHILLIP
              </p>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-[#1B2D4F] uppercase tracking-tight">
                BRAND INQUIRY FORM
              </h2>
            </div>

            {presetData && (
              <div className="p-4 rounded bg-[#E8F0F7] border border-[#4A6B8A]/20 flex items-center justify-between text-xs text-[#1B2D4F]">
                <div>
                  <span className="font-bold">Preset Modeller Selection:</span>{' '}
                  {presetData.platform} • {presetData.category} • {presetData.budget}
                </div>
                <ShieldCheck className="w-4 h-4 text-[#4A6B8A]" />
              </div>
            )}

            {submitted ? (
              <div className="p-8 rounded-lg bg-[#1B2D4F] text-white text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#D4A5B0] mx-auto" />
                <h3 className="font-heading font-extrabold text-xl uppercase">
                  INQUIRY RECEIVED
                </h3>
                <p className="text-xs text-[#E8F0F7]/90 font-light max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. De-André Phillip has received your brand message for <strong>{formData.brandName || 'your brand'}</strong> and will follow up via <strong>{formData.email}</strong> within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-[#A8C4D8] underline hover:text-white"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#1B2D4F]">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alexandra Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded border border-[#4A6B8A]/30 bg-[#E8F0F7]/30 text-xs text-[#1B2D4F] focus:outline-none focus:border-[#1B2D4F]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#1B2D4F]">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alexandra@yourbrand.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded border border-[#4A6B8A]/30 bg-[#E8F0F7]/30 text-xs text-[#1B2D4F] focus:outline-none focus:border-[#1B2D4F]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#1B2D4F]">
                      Brand Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Aura Travel Gear"
                      value={formData.brandName}
                      onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded border border-[#4A6B8A]/30 bg-[#E8F0F7]/30 text-xs text-[#1B2D4F] focus:outline-none focus:border-[#1B2D4F]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#1B2D4F]">
                      Website / Social Link
                    </label>
                    <input
                      type="url"
                      placeholder="https://yourbrand.com"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      className="w-full px-4 py-2.5 rounded border border-[#4A6B8A]/30 bg-[#E8F0F7]/30 text-xs text-[#1B2D4F] focus:outline-none focus:border-[#1B2D4F]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#1B2D4F]">
                      Platform Focus
                    </label>
                    <select
                      value={formData.primaryPlatform}
                      onChange={(e) => setFormData({ ...formData, primaryPlatform: e.target.value })}
                      className="w-full px-3 py-2.5 rounded border border-[#4A6B8A]/30 bg-[#E8F0F7]/30 text-xs text-[#1B2D4F] focus:outline-none"
                    >
                      <option value="YouTube">YouTube</option>
                      <option value="TikTok">TikTok</option>
                      <option value="Both">YouTube & TikTok</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#1B2D4F]">
                      Vertical
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3 py-2.5 rounded border border-[#4A6B8A]/30 bg-[#E8F0F7]/30 text-xs text-[#1B2D4F] focus:outline-none"
                    >
                      <option value="Lifestyle">Lifestyle</option>
                      <option value="Travel">Travel</option>
                      <option value="Beauty">Beauty</option>
                      <option value="Fashion">Fashion</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#1B2D4F]">
                      Target Monthly Budget
                    </label>
                    <select
                      value={formData.monthlyBudget}
                      onChange={(e) => setFormData({ ...formData, monthlyBudget: e.target.value })}
                      className="w-full px-3 py-2.5 rounded border border-[#4A6B8A]/30 bg-[#E8F0F7]/30 text-xs text-[#1B2D4F] focus:outline-none"
                    >
                      <option value="$5k-$15k">$5,000 - $15,000</option>
                      <option value="$15k-$30k">$15,000 - $30,000</option>
                      <option value="$30k+">$30,000+</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-[#1B2D4F]">
                    Campaign Goals / Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your campaign timelines, target creator archetypes, or key product launch details..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded border border-[#4A6B8A]/30 bg-[#E8F0F7]/30 text-xs text-[#1B2D4F] focus:outline-none focus:border-[#1B2D4F]"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="cta-button w-full text-xs font-bold uppercase justify-center mt-2"
                >
                  <span>Submit Direct Inquiry to De-André</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

          {/* Info Side */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#1B2D4F] text-white rounded-xl p-8 border border-[#A8C4D8]/20 shadow-lg space-y-6">
              <span className="text-xs font-bold uppercase tracking-[3px] text-[#D4A5B0]">
                FOUNDER ACCESS
              </span>
              <h3 className="font-heading font-extrabold text-2xl uppercase tracking-tight text-white">
                DIRECT COMMUNICATION
              </h3>

              <div className="space-y-4 text-xs text-[#E8F0F7]/85 font-light leading-relaxed">
                <p>
                  At Crystal Skys Media, you are never passed off to automated support reps or outsourced call centers.
                </p>

                <div className="p-4 rounded bg-white/5 border border-white/10 space-y-2">
                  <p className="text-[11px] font-bold uppercase text-[#A8C4D8]">
                    Direct Founder Email:
                  </p>
                  <a
                    href="mailto:deandre@crystalskysmedia.com"
                    className="text-sm font-semibold text-white hover:text-[#D4A5B0] transition-colors block"
                  >
                    deandre@crystalskysmedia.com
                  </a>
                </div>

                <p className="text-[11px] text-[#A8C4D8]">
                  Response SLA: Guaranteed within 24 business hours.
                </p>
              </div>
            </div>

            {/* Quick Commitments */}
            <div className="bg-white rounded-xl p-6 border border-[#4A6B8A]/20 space-y-3">
              <h4 className="font-heading font-bold text-xs uppercase text-[#1B2D4F]">
                Our Response Commitment
              </h4>
              <ul className="text-xs text-[#1B2D4F]/80 space-y-2 font-light">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A5B0]" />
                  <span>No automated sales pitches or pressure tactics.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A5B0]" />
                  <span>Honest assessment if creator marketing fits your product.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A5B0]" />
                  <span>Transparent campaign proposal with clear deliverables.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <section className="space-y-8">
          <div className="border-b border-[#4A6B8A]/20 pb-4">
            <p className="section-title text-xs font-bold uppercase tracking-[3px] text-[#4A6B8A]">
              CLARITY
            </p>
            <h2 className="font-heading font-extrabold text-3xl text-[#1B2D4F] uppercase tracking-tight">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bento-card cursor-pointer"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-heading font-bold text-sm text-[#1B2D4F] uppercase">
                      {faq.q}
                    </h3>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#4A6B8A] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#4A6B8A] shrink-0" />
                    )}
                  </div>
                  {isOpen && (
                    <p className="text-xs text-[#1B2D4F]/80 font-light leading-relaxed pt-3 border-t border-[#4A6B8A]/15 mt-3">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
