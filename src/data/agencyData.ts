import { Pillar, ServiceDetail, IndustryNiche, SampleShortlistCard, FaqItem, PageType } from '../types';
import routeMeta from './routeMeta.json';

/**
 * Public LinkedIn profile URL. Leave empty to hide LinkedIn links across the site.
 */
export const LINKEDIN_URL = 'https://www.linkedin.com/in/deandrephillip';

/**
 * Optional booking calendar URL (e.g. Calendly or Cal.com).
 * Leave empty to display the clearly marked [INSERT BOOKING LINK] placeholder.
 */
export const BOOKING_URL: string = '';

export const FOUNDER_NAME = 'De-André Phillip';
export const FOUNDER_EMAIL = 'deandre@crystalskysmedia.com';
export const SITE_NAME = 'Crystal Skys Media';
export const SITE_URL = routeMeta.siteUrl;

export const CTA_PRIMARY_LABEL = 'Get a free 5-creator shortlist';
export const CTA_SECONDARY_LABEL = 'See how it works';
export const CTA_BOOK_CALL_LABEL = 'Book a call';

/**
 * Clearly marked placeholders for owner review. Do not ship bracketed text live
 * without replacing these with your actual terms, timelines and credentials.
 */
export const AGENCY_PLACEHOLDERS = {
  feeRange: '[INSERT FEE RANGE / MINIMUM]',
  shortlistTurnaround: '[INSERT SHORTLIST TURNAROUND]',
  campaignLeadTime: '[INSERT CAMPAIGN LEAD TIME]',
  replyTime: '[INSERT REPLY TIME, e.g. "within 2 business days"]',
  founderCredentials: '[INSERT CREDENTIALS]',
  marketsServed: '[INSERT MARKETS / GEOGRAPHIES SERVED]',
  bookingLink: '[INSERT BOOKING LINK]',
  feeTerms: '[INSERT FEE TERMS / PAYMENT SCHEDULE]',
  governingLaw: '[INSERT GOVERNING JURISDICTION]',
  legalEntity: '[INSERT LEGAL ENTITY NAME, if applicable]',
  effectiveDate: '[INSERT EFFECTIVE DATE]',
};

/**
 * Returns true when a value is blank or still contains an [INSERT] / [CONFIRM] placeholder.
 * Used to hide incomplete sections, rows, buttons and clauses on the live site.
 */
export function isPlaceholder(value?: string | null): boolean {
  if (!value || !value.trim()) return true;
  return /\[(INSERT|CONFIRM)\b/i.test(value);
}

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  ogImage: string;
  ogImageAlt: string;
  noIndex?: boolean;
}

export const PAGE_META: Record<PageType, PageMeta> = routeMeta.routes as Record<PageType, PageMeta>;

export const AGENCY_PILLARS: Pillar[] = [
  {
    number: '01',
    title: 'Honesty over hype',
    subtitle: 'Clear expectations and real signals',
    description:
      'We do not promise viral outcomes or sell inflated follower counts. We review creators on audience fit, steady recent viewership and whether their channel matches your brand tone.',
  },
  {
    number: '02',
    title: 'Relationship-first',
    subtitle: 'Respect for brands and creators alike',
    description:
      'Strong partnerships come from genuine product fit, fair negotiation and clear creative briefs. When creators feel respected, the finished video reflects it.',
  },
  {
    number: '03',
    title: 'Focused expertise',
    subtitle: 'Built around YouTube and TikTok',
    description:
      'We stay focused on YouTube integrations and TikTok campaigns for lifestyle, travel, beauty and fashion brands so every shortlist reflects how those formats actually perform.',
  },
];

export const CORE_SERVICES: ServiceDetail[] = [
  {
    id: 'creator-identification',
    number: '01',
    title: 'Creator research',
    shortDesc:
      'Finding YouTube and TikTok creators whose audience and tone genuinely fit your product.',
    fullDesc:
      'We look past surface-level keyword searches. We watch recent uploads, study content tone, check who shows up in the comments and map out creators who naturally speak to your customers.',
    keyDeliverables: [
      'Hand-picked creator shortlist',
      'Audience and geography review',
      'Content tone and visual fit check',
      'Channel and format pairing',
    ],
    platforms: ['YouTube', 'TikTok'],
  },
  {
    id: 'vetting-due-diligence',
    number: '02',
    title: 'Manual vetting',
    shortDesc:
      'Checking view consistency, comment quality, sponsor load and brand fit before outreach.',
    fullDesc:
      'Before a creator reaches your shortlist, we review recent upload performance alongside older posts, read through comment threads, check how often they run paid reads and scan past content for brand risk.',
    keyDeliverables: [
      'View consistency review across recent uploads',
      'Comment quality and audience sentiment read',
      'Sponsor saturation and competitor check',
      'Public content and brand-fit screening',
    ],
    platforms: ['YouTube', 'TikTok'],
  },
  {
    id: 'outreach-negotiation',
    number: '03',
    title: 'Outreach and negotiation',
    shortDesc:
      'Thoughtful creator pitches, fair rate negotiation and clear usage terms.',
    fullDesc:
      'Creators ignore generic mass emails. We write tailored pitches explaining why your product belongs on their channel, then handle rate negotiation, usage rights, exclusivity windows and delivery dates.',
    keyDeliverables: [
      'Personalized creator outreach',
      'Rate negotiation with visible creator quotes',
      'Usage rights and paid-ad permission terms',
      'Deliverable schedules and exclusivity notes',
    ],
    platforms: ['YouTube', 'TikTok'],
  },
  {
    id: 'campaign-management',
    number: '04',
    title: 'Campaign management',
    shortDesc:
      'Creative briefing, draft reviews, posting coordination and straightforward wrap-up notes.',
    fullDesc:
      'From writing a concise creative brief to checking draft videos, confirming disclosure requirements and compiling post-campaign observations, we keep every moving part organized so your team stays focused.',
    keyDeliverables: [
      'Creative brief and key talking points',
      'Draft review and feedback coordination',
      'Disclosure and tracking link verification',
      'Clear post-campaign summary report',
    ],
    platforms: ['YouTube', 'TikTok'],
  },
];

export const SERVICE_TRANSPARENCY_ITEMS = [
  {
    label: 'Management fee range / minimum',
    value: AGENCY_PLACEHOLDERS.feeRange,
    note: 'Agreed upfront as a flat fee alongside direct, visible creator quotes.',
  },
  {
    label: 'Free shortlist turnaround',
    value: AGENCY_PLACEHOLDERS.shortlistTurnaround,
    note: 'Time from receiving your completed brief to emailing your five researched creators.',
  },
  {
    label: 'Typical campaign lead time',
    value: AGENCY_PLACEHOLDERS.campaignLeadTime,
    note: 'Recommended buffer from campaign kickoff to first scheduled publish date.',
  },
];

export const FIT_QUALIFIER = {
  goodFit: [
    'Lifestyle, travel, beauty or fashion brands planning YouTube or TikTok creator partnerships.',
    'Teams that want direct access to the founder doing the research, outreach and negotiation.',
    'Brands that care about audience fit, view consistency and honest vetting over raw follower counts.',
    'Marketers who prefer clear flat fees and visible creator quotes instead of bundled agency markups.',
  ],
  notFit: [
    'Brands looking for guaranteed sales, viral view targets or overnight launch turnarounds.',
    'Teams seeking high-volume gifting or automated mass DM outreach to hundreds of accounts at once.',
    'Categories outside consumer lifestyle, travel, beauty and fashion.',
    'Projects looking for full-service paid media buying, PR or brand-side creative production.',
  ],
};

export interface ScopeOfferingItem {
  channel: string;
  status: string;
  details: string;
  isCore?: boolean;
}

export const CHANNEL_SCOPE_MATRIX: ScopeOfferingItem[] = [
  {
    channel: 'YouTube (long-form & Shorts)',
    status: 'Offered',
    details: 'Core focus: research, manual vetting, outreach, negotiation and campaign management.',
    isCore: true,
  },
  {
    channel: 'TikTok (organic creator posts)',
    status: 'Offered',
    details: 'Core focus: creator pairing, briefing, draft review, disclosures and wrap-up notes.',
    isCore: true,
  },
  {
    channel: 'Instagram',
    status: '[CONFIRM: Offered as add-on / Not offered]',
    details: 'Not currently part of our core focus; confirm here whether Instagram Reels or Stories can be included.',
  },
  {
    channel: 'UGC (unposted content for ads)',
    status: '[CONFIRM: Offered / Not offered]',
    details: 'Clarify whether you source creators solely for organic channel posts or also produce standalone UGC assets.',
  },
  {
    channel: 'TikTok Shop & affiliate seeding',
    status: '[CONFIRM: Offered / Not offered]',
    details: 'Clarify whether TikTok Shop coordination and commission-only affiliate management are in scope.',
  },
  {
    channel: 'Whitelisting / Spark ads permissions',
    status: '[CONFIRM: Rights negotiated / Full ad buying not offered]',
    details: 'Note clearly whether you only negotiate paid-usage/Spark ad codes during creator contracts or manage ads.',
  },
];

export const INDUSTRY_NICHES: IndustryNiche[] = [
  {
    id: 'travel',
    name: 'Travel & hospitality',
    shortLabel: 'Travel',
    tagline: 'Destination stories, packing habits and travel gear worth bringing.',
    description:
      'We pair luggage, booking platforms, stays and travel essentials with creators whose journey videos make viewers picture themselves on the trip.',
    creatorTypes: ['Long-form travel vloggers', 'Solo trip planners', 'Packing and carry-on reviewers'],
    sampleFormats: ['Pack-with-me segments', 'Travel gear field tests', 'Destination guide integrations'],
    focusPlatform: 'YouTube & TikTok',
    image: '/images/travel.jpg',
    tintColor: '#4A6B8A',
    accentColor: '#A8C4D8',
  },
  {
    id: 'beauty',
    name: 'Beauty & skincare',
    shortLabel: 'Beauty',
    tagline: 'Routine walkthroughs, texture demos and candid wear tests.',
    description:
      'We help skincare and beauty brands earn trust through creators who show products in real lighting, explain ingredients plainly and share honest impressions.',
    creatorTypes: ['Skincare educators', 'Makeup artists', 'Routine and wear-test creators'],
    sampleFormats: ['Morning or evening routine integration', 'First-impression and follow-up wear tests', 'Product empties roundups'],
    focusPlatform: 'YouTube & TikTok',
    image: '/images/beauty.jpg',
    tintColor: '#D4A5B0',
    accentColor: '#E9CBD3',
  },
  {
    id: 'fashion',
    name: 'Fashion & apparel',
    shortLabel: 'Fashion',
    tagline: 'Capsule wardrobes, fit commentary and practical styling ideas.',
    description:
      'We connect apparel and accessories labels with creators who show how pieces drape, move and repeat across everyday outfits rather than staged one-off looks.',
    creatorTypes: ['Styling educators', 'Capsule wardrobe creators', 'Everyday outfit vloggers'],
    sampleFormats: ['One piece styled multiple ways', 'Seasonal wardrobe try-ons', 'Fit and fabric walkthroughs'],
    focusPlatform: 'TikTok & YouTube Shorts',
    image: '/images/fashion.jpg',
    tintColor: '#B8A5C8',
    accentColor: '#D4C7DF',
  },
  {
    id: 'lifestyle',
    name: 'Lifestyle & home',
    shortLabel: 'Lifestyle',
    tagline: 'Daily routines, calm interiors and products woven into real life.',
    description:
      'We match home, wellness and everyday consumer brands with creators whose regular vlogs give products natural context instead of feeling bolted on.',
    creatorTypes: ['Daily and weekly vloggers', 'Home organization creators', 'Wellness routine storytellers'],
    sampleFormats: ['Day-in-the-life integrations', 'Home refresh or desk setup tours', 'Monthly favorites mentions'],
    focusPlatform: 'YouTube & TikTok',
    image: '/images/lifestyle.jpg',
    tintColor: '#7B9CB9',
    accentColor: '#C5DCED',
  },
];

export const HOW_WE_WORK_STEPS = [
  {
    step: '01',
    title: 'Free 5-creator shortlist',
    desc: 'Share your product, audience and goals. We research and send five vetted creators with clear notes on why each one fits—before you commit to anything.',
  },
  {
    step: '02',
    title: 'Campaign plan and scope',
    desc: 'If the shortlist feels right, we confirm deliverables, platforms, creative angle, usage rights and a flat management fee alongside direct creator budgets.',
  },
  {
    step: '03',
    title: 'Outreach and briefing',
    desc: 'We handle personalized outreach, rate negotiation, agreements and concise creative briefs so creators know what matters without losing their natural voice.',
  },
  {
    step: '04',
    title: 'Review and wrap-up',
    desc: 'We coordinate drafts, check disclosures and tracking links, confirm posts go live on schedule and share a plain-English summary of results and learnings.',
  },
];

export const SAMPLE_SHORTLIST: SampleShortlistCard[] = [
  {
    id: 'carry-on-vlogger',
    archetype: 'Carry-on travel vlogger',
    niche: 'Travel',
    platform: 'YouTube long-form',
    verdict: 'Would shortlist',
    summary: 'Calm, practical trip packing and weekend-flight breakdowns where gear earns screen time naturally.',
    viewConsistency: 'Recent uploads hold a steady baseline without relying on a single outlier clip.',
    audienceFit: 'Viewers regularly ask about luggage durability, cabin sizing and itinerary planning.',
    commentQuality: 'Detailed questions and follow-up replies show people actually watch before buying.',
    sponsorSaturation: 'Occasional integrations with non-competing travel services; plenty of unsponsored posts in between.',
  },
  {
    id: 'viral-transition-account',
    archetype: 'Viral transition account',
    niche: 'Fashion',
    platform: 'TikTok',
    verdict: 'Would pass',
    summary: 'Quick outfit transitions set to trending audio with fast editing and little spoken context.',
    viewConsistency: 'A few huge spikes hide otherwise erratic views from week to week.',
    audienceFit: 'Broad entertainment crowd with weak signals of purchase intent for specific garments.',
    commentQuality: 'Mostly emojis and song requests rather than questions about fit, fabric or where to buy.',
    sponsorSaturation: 'Heavy cadence of unrelated sponsored tags in rapid succession.',
  },
  {
    id: 'ingredient-focused-reviewer',
    archetype: 'Ingredient-focused skincare reviewer',
    niche: 'Beauty',
    platform: 'YouTube & TikTok',
    verdict: 'Would shortlist',
    summary: 'Unfiltered close-up texture checks and calm ingredient walkthroughs filmed in consistent daylight.',
    viewConsistency: 'Predictable reach across recurring routine and product-comparison formats.',
    audienceFit: 'Audience actively discusses skin concerns, layering order and product longevity.',
    commentQuality: 'Thoughtful back-and-forth with viewers reporting back after trying past recommendations.',
    sponsorSaturation: 'Selective partnerships with clear disclosures and visible willingness to note limitations.',
  },
  {
    id: 'daily-home-routine-vlogger',
    archetype: 'Quiet home-routine vlogger',
    niche: 'Lifestyle',
    platform: 'YouTube long-form',
    verdict: 'Would shortlist',
    summary: 'Slow morning resets, kitchen tidying and small-space upgrades woven into weekly vlogs.',
    viewConsistency: 'Stable returning viewership across weekly episodes rather than trend-chasing bursts.',
    audienceFit: 'Viewers frequently ask for links to everyday home goods, storage and coffee setup items.',
    commentQuality: 'Warm, conversational threads from repeat viewers who trust the creator’s taste.',
    sponsorSaturation: 'Balanced spacing between paid mentions and personal recommendations.',
  },
  {
    id: 'unboxing-haul-channel',
    archetype: 'Fast-turnaround haul channel',
    niche: 'Beauty & fashion',
    platform: 'TikTok',
    verdict: 'Would pass',
    summary: 'High-volume weekly unboxings covering dozens of products quickly with minimal follow-up.',
    viewConsistency: 'Steady volume, though retention signals weaken once items look interchangeable.',
    audienceFit: 'Bargain-browsing viewers more focused on giveaways and novelty than brand affinity.',
    commentQuality: 'Short generic reactions and giveaway entries with little product discussion.',
    sponsorSaturation: 'Crowded feed featuring overlapping categories and competing brands back to back.',
  },
];

export const AGENCY_COMPARISON = [
  {
    feature: 'Day-to-day contact',
    traditional: 'Usually a dedicated account manager supported by specialists across larger teams',
    crystalSkys: 'Direct founder involvement from De-André Phillip from shortlist through wrap-up',
  },
  {
    feature: 'Capacity & breadth',
    traditional: 'Well suited to multi-market, high-volume programs spanning many channels at once',
    crystalSkys: 'Intentionally small slate focused on YouTube and TikTok across four core categories',
  },
  {
    feature: 'Creator discovery',
    traditional: 'Typically combines creator-database software and historical benchmarks with strategist review',
    crystalSkys: 'Manual channel review covering view consistency, comment quality and sponsor spacing',
  },
  {
    feature: 'Pricing structure',
    traditional: 'Varies by agency—some bill flat retainers, others percent-of-spend or bundled campaign fees',
    crystalSkys: 'Separate flat management fee agreed upfront with creator quotes shared directly',
  },
  {
    feature: 'Proof of approach',
    traditional: 'Often relies on multi-year case studies and established client rosters',
    crystalSkys: 'Early-stage studio offering a free, no-obligation 5-creator shortlist before any commitment',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What is included in the free 5-creator shortlist?',
    answer:
      'After you share your brand, product, target geography and goals, we send five researched YouTube or TikTok creators along with plain-English notes on view consistency, audience fit, comment quality and sponsor saturation—plus a suggested angle for each channel.',
  },
  ...(!isPlaceholder(AGENCY_PLACEHOLDERS.shortlistTurnaround)
    ? [
        {
          question: 'How long does the free shortlist take?',
          answer: `Current turnaround for the free 5-creator shortlist is ${AGENCY_PLACEHOLDERS.shortlistTurnaround}. We reply directly by email to confirm we received your brief and when to expect your list.`,
        },
      ]
    : []),
  {
    question: 'Is there any obligation or cost for the shortlist?',
    answer:
      'None. The 5-creator shortlist is completely free with no obligation to book a campaign, sign a retainer or hop on a sales call unless you want to discuss moving forward.',
  },
  {
    question: 'Who reviews and responds to inquiries?',
    answer: `Every inquiry goes directly to founder ${FOUNDER_NAME}, who reads and replies personally by email.${
      !isPlaceholder(AGENCY_PLACEHOLDERS.replyTime)
        ? ` Expected reply time: ${AGENCY_PLACEHOLDERS.replyTime}.`
        : ''
    }`,
  },
  {
    question: 'How does pricing work if we decide to move forward?',
    answer: `We charge a flat management fee agreed upfront${
      !isPlaceholder(AGENCY_PLACEHOLDERS.feeRange)
        ? ` (${AGENCY_PLACEHOLDERS.feeRange})`
        : ''
    }. Creator quotes are shared openly alongside the management fee rather than hidden inside bundled markups.`,
  },
  {
    question: !isPlaceholder(AGENCY_PLACEHOLDERS.marketsServed)
      ? 'Which platforms, categories and regions do you cover?'
      : 'Which platforms and categories do you focus on?',
    answer: `We focus on YouTube (long-form integrations and Shorts) and TikTok for lifestyle, travel, beauty and fashion brands.${
      !isPlaceholder(AGENCY_PLACEHOLDERS.marketsServed)
        ? ` Markets served: ${AGENCY_PLACEHOLDERS.marketsServed}.`
        : ''
    }`,
  },
];
