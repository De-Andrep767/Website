import { Pillar, ServiceDetail, IndustryNiche, SampleShortlistCard, FaqItem } from '../types';

/**
 * Public LinkedIn profile URL. Leave empty to hide LinkedIn links across the site.
 */
export const LINKEDIN_URL = '';

export const FOUNDER_NAME = 'De-André Phillip';
export const FOUNDER_EMAIL = 'deandre@crystalskysmedia.com';
export const SITE_NAME = 'Crystal Skys Media';

export const CTA_PRIMARY_LABEL = 'Get a free 5-creator shortlist';
export const CTA_SECONDARY_LABEL = 'See how it works';

export const PAGE_META: Record<
  'home' | 'services' | 'about' | 'contact' | 'privacy',
  { title: string; description: string; hash: string }
> = {
  home: {
    title: 'Crystal Skys Media — Find the creators your customers believe',
    description:
      'We research, vet and manage YouTube and TikTok partnerships for lifestyle, travel, beauty and fashion brands. Work directly with the founder.',
    hash: '#/',
  },
  services: {
    title: 'Services — Crystal Skys Media',
    description:
      'Creator research, manual vetting, outreach, negotiation and campaign management for YouTube and TikTok partnerships.',
    hash: '#/services',
  },
  about: {
    title: 'About — Crystal Skys Media',
    description:
      'Meet De-André Phillip and learn how Crystal Skys Media runs transparent, founder-led influencer partnerships.',
    hash: '#/about',
  },
  contact: {
    title: 'Get a free 5-creator shortlist — Crystal Skys Media',
    description:
      'Request a tailored 5-creator shortlist for your brand or write directly to founder De-André Phillip.',
    hash: '#/contact',
  },
  privacy: {
    title: 'Privacy policy (draft) — Crystal Skys Media',
    description:
      'Draft privacy policy for Crystal Skys Media pending owner review.',
    hash: '#/privacy',
  },
};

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
    image: './images/travel.jpg',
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
    image: './images/beauty.jpg',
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
    image: './images/fashion.jpg',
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
    image: './images/lifestyle.jpg',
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
    feature: 'Who runs your account',
    traditional: 'Often handed to junior coordinators after kickoff',
    crystalSkys: 'Direct founder involvement from De-André Phillip throughout',
  },
  {
    feature: 'How creators are vetted',
    traditional: 'Database filters leaning heavily on follower counts',
    crystalSkys: 'Manual review of view consistency, comments and sponsor load',
  },
  {
    feature: 'How pricing is shared',
    traditional: 'Bundled package totals where fees and payouts blur together',
    crystalSkys: 'Separate flat management fee with visible creator rates',
  },
  {
    feature: 'How we communicate',
    traditional: 'Layer of account managers and ticket queues',
    crystalSkys: 'Direct email conversations with the person doing the work',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Who reviews and responds to inquiries?',
    answer:
      'Every inquiry goes directly to founder De-André Phillip, who reads and replies personally by email.',
  },
  {
    question: 'Why are you upfront about being an early-stage agency?',
    answer:
      'We would rather be straight with you than invent case studies or borrow logos. Working with a small, founder-led studio means your campaign gets close attention and honest judgment from day one.',
  },
  {
    question: 'What is included in the free 5-creator shortlist?',
    answer:
      'After you share your brand, product and goals, we put together five researched YouTube or TikTok creators along with short notes on view consistency, audience fit, comment quality and sponsor load.',
  },
  {
    question: 'How does pricing work if we decide to move forward?',
    answer:
      'We charge a clear, flat management fee agreed upfront. Creator fees are shared directly with you rather than bundled inside hidden markups.',
  },
  {
    question: 'Which platforms and categories do you focus on?',
    answer:
      'We work on YouTube (long-form integrations and Shorts) and TikTok, specifically for lifestyle, travel, beauty and fashion brands.',
  },
];
