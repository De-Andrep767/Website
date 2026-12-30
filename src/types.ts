export type PageType = 'home' | 'about' | 'services' | 'contact' | 'privacy' | 'terms' | 'not-found';

export type NicheId = 'travel' | 'beauty' | 'fashion' | 'lifestyle';

export interface PresetStrategy {
  platform: string;
  category: string;
  budget: string;
}

export interface ServiceDetail {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  keyDeliverables: string[];
  platforms: ('YouTube' | 'TikTok')[];
}

export interface Pillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface IndustryNiche {
  id: NicheId;
  name: string;
  shortLabel: string;
  tagline: string;
  description: string;
  creatorTypes: string[];
  sampleFormats: string[];
  focusPlatform: string;
  image: string;
  tintColor: string;
  accentColor: string;
}

export interface SampleShortlistCard {
  id: string;
  archetype: string;
  niche: string;
  platform: string;
  verdict: 'Would shortlist' | 'Would pass';
  summary: string;
  viewConsistency: string;
  audienceFit: string;
  commentQuality: string;
  sponsorSaturation: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
