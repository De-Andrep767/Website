import { Pillar, ServiceDetail, IndustryNiche } from '../types';

export const AGENCY_PILLARS: Pillar[] = [
  {
    number: '01',
    title: 'Honesty Over Hype',
    subtitle: 'Transparent expectations & real metrics',
    description: 'We don’t promise viral miracles or sell inflated follower counts. We evaluate creators on true audience alignment, historical view consistency, and brand safety.',
    iconName: 'ShieldCheck'
  },
  {
    number: '02',
    title: 'Relationship-First',
    subtitle: 'Respect for both brands and creators',
    description: 'Great creator campaigns are built on genuine enthusiasm, fair negotiation, and clear creative briefs. We build long-term goodwill that shows in final content.',
    iconName: 'HeartHandshake'
  },
  {
    number: '03',
    title: 'Focused Expertise',
    subtitle: 'Dedicated to YouTube & TikTok',
    description: 'We focus strictly on YouTube integrations and TikTok activations for lifestyle, travel, beauty, and fashion brands. Deep specialization means better execution.',
    iconName: 'Target'
  }
];

export const CORE_SERVICES: ServiceDetail[] = [
  {
    id: 'creator-identification',
    number: '01',
    title: 'Creator Identification',
    shortDesc: 'Mapping your brand ethos to high-performing content creators on YouTube and TikTok.',
    fullDesc: 'We go beyond superficial keyword searches. We analyze content tone, audience demographic overlap, comment sentiment, and aesthetic synergy to build a curated roster of aligned creators.',
    keyDeliverables: [
      'Tailored Creator Discovery Roster',
      'Audience Demographic & Geographic Alignment',
      'Content Aesthetic & Tone Evaluation',
      'Platform-Specific Channel Mapping'
    ],
    platforms: ['YouTube', 'TikTok'],
    iconName: 'Search'
  },
  {
    id: 'vetting-due-diligence',
    number: '02',
    title: 'Vetting & Due Diligence',
    shortDesc: 'Rigorous audience authenticity checks and brand safety analysis before outreach.',
    fullDesc: 'Protect your brand equity with deep-dive audits. We analyze view-to-engagement ratios, historical sponsor performance, audience bot scores, and past brand affiliations.',
    keyDeliverables: [
      'Audience Authenticity & Bot Audit',
      'Historical View Stability Analysis',
      'Past Sponsorship Saturation Check',
      'Brand Safety & Controversy Screening'
    ],
    platforms: ['YouTube', 'TikTok'],
    iconName: 'CheckCircle2'
  },
  {
    id: 'outreach-negotiation',
    number: '03',
    title: 'Outreach & Negotiation',
    shortDesc: 'Respectful, professional creator communications and fair contract structuring.',
    fullDesc: 'Creators ignore generic template emails. We craft personalized pitches that highlight why your brand fits their channel, then handle rate negotiation, usage rights, and timeline agreements.',
    keyDeliverables: [
      'Personalized Creator Pitching',
      'Rate Negotiation & Fair Pricing Benchmarks',
      'Usage Rights & Whitelisting Terms',
      'Deliverable Timelines & Exclusivity Clauses'
    ],
    platforms: ['YouTube', 'TikTok'],
    iconName: 'MessageSquare'
  },
  {
    id: 'campaign-activation',
    number: '04',
    title: 'Campaign Activation',
    shortDesc: 'Seamless brief delivery, content review, posting coordination, and post-campaign analysis.',
    fullDesc: 'From issuing clear creative briefs to managing review cycles and tracking live performance, we manage the operational details so your team can focus on core growth.',
    keyDeliverables: [
      'Creative Brief & Talking Points Setup',
      'Draft Content & Talking Points Review',
      'FTC Compliance & Link Tracking Verification',
      'Comprehensive Post-Campaign Performance Report'
    ],
    platforms: ['YouTube', 'TikTok'],
    iconName: 'Rocket'
  }
];

export const INDUSTRY_NICHES: IndustryNiche[] = [
  {
    id: 'lifestyle',
    name: 'Lifestyle',
    tagline: 'Authentic daily routines, home design, and personal wellness.',
    description: 'Connecting lifestyle brands with creators whose daily vlogs and routine videos naturally feature elevated product integrations.',
    creatorTypes: ['Daily Vloggers', 'Minimalist & Home Decorators', 'Wellness & Morning Routine Creators'],
    sampleFormats: ['Dedicated Studio Tours', 'Integrated Daily Routine Highlights', 'Product Hauls & Monthly Favorites'],
    focusPlatform: 'YouTube & TikTok'
  },
  {
    id: 'travel',
    name: 'Travel & Hospitality',
    tagline: 'Immersive destination storytelling and travel essential showcases.',
    description: 'Pairing travel gear, luxury stays, and booking platforms with creators who capture visually stunning journey narratives.',
    creatorTypes: ['Cinematic Travel Vloggers', 'Solo Female Travelers', 'Packing & Luggage Specialists'],
    sampleFormats: ['Destination Guides & Pack-With-Me', 'In-Depth Travel Tech & Gear Reviews', 'Short-Form Destination Highlights'],
    focusPlatform: 'YouTube & TikTok'
  },
  {
    id: 'beauty',
    name: 'Beauty & Skincare',
    tagline: 'In-depth ingredient breakdowns, routine tutorials, and honest wear tests.',
    description: 'Enabling skincare and beauty brands to build consumer trust through detailed, unedited product demonstrations and honest feedback.',
    creatorTypes: ['Skincare Educators / Estheticians', 'Makeup Artists', 'GRWM (Get Ready With Me) Creators'],
    sampleFormats: ['Wear Tests & 14-Day Results', 'Full Face / Routine Tutorials', 'Product Empties & Honest Reviews'],
    focusPlatform: 'YouTube & TikTok'
  },
  {
    id: 'fashion',
    name: 'Fashion & Apparel',
    tagline: 'Capsule wardrobes, styling guides, and high-engagement fit reviews.',
    description: 'Partnering fashion labels with style mavens who demonstrate versatility, quality, and fit across dynamic lookbooks.',
    creatorTypes: ['Style Consultants', 'Capsule Wardrobe Advocates', 'High-Street & Luxury Haul Creators'],
    sampleFormats: ['Styling 1 Piece 5 Ways', 'Seasonal Capsule Wardrobe Try-Ons', 'GRWM Style Vlogs & OOTD Shorts'],
    focusPlatform: 'TikTok & YouTube Shorts'
  }
];

export const HOW_WE_WORK_STEPS = [
  {
    step: '01',
    title: 'Brand Alignment Call',
    desc: 'We map your growth goals, target customer profiles, channel priorities, and campaign budget parameters.'
  },
  {
    step: '02',
    title: 'Custom Creator Roster',
    desc: 'We present a vetted, hand-selected list of creators with engagement data, historical view averages, and proposed formats.'
  },
  {
    step: '03',
    title: 'Outreach & Briefing',
    desc: 'We manage personalized creator communications, rate negotiations, usage rights contracts, and creative briefing.'
  },
  {
    step: '04',
    title: 'Execution & Reporting',
    desc: 'We oversee content review, FTC compliance checks, live posting schedules, and deliver transparent performance reporting.'
  }
];

export const AGENCY_COMPARISON = [
  {
    feature: 'Account Management',
    traditional: 'Assigned to junior coordinators',
    crystalSkys: '100% direct founder management by De-André Phillip'
  },
  {
    feature: 'Creator Vetting',
    traditional: 'Automated database scraping & follower counts',
    crystalSkys: 'Hand-vetted view consistency, comment sentiment & brand safety'
  },
  {
    feature: 'Pricing & Transparency',
    traditional: 'Markups hidden inside bundled package quotes',
    crystalSkys: 'Clear, transparent service fee structure with honest rates'
  },
  {
    feature: 'Client Capacity',
    traditional: 'Mass-volume accounts, templated pitches',
    crystalSkys: 'Selective brand roster to ensure deep strategic focus'
  }
];

export const FAQS = [
  {
    question: 'Why do you describe Crystal Skys Media as an early-stage agency?',
    answer: 'We lead with total transparency. We are a newly founded, boutique agency. Rather than manufacturing fake case studies or claiming fictitious past clients, we treat our early-stage position as our greatest asset: our founding clients receive our full, undivided executive attention, total dedication, and zero corporate overhead.'
  },
  {
    question: 'Which social platforms do you specialize in?',
    answer: 'We specialize strictly in YouTube (long-form video integrations and YouTube Shorts) and TikTok. These platforms offer the highest narrative depth and purchasing intent for lifestyle, travel, beauty, and fashion brands.'
  },
  {
    question: 'How do you structure your pricing?',
    answer: 'We work on either a transparent campaign-based management fee or a monthly retainer, depending on your brand’s activation frequency. Creator payout budgets are passed through with complete visibility—no hidden markups.'
  },
  {
    question: 'Who handles our account day-to-day?',
    answer: 'De-André Phillip, founder of Crystal Skys Media, personally leads every strategy, creator audit, negotiation, and report. You will never be handed off to junior account staff.'
  }
];
