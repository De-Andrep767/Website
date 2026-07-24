export type PageType = 'home' | 'about' | 'services' | 'contact';

export interface ServiceDetail {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  keyDeliverables: string[];
  platforms: ('YouTube' | 'TikTok')[];
  iconName: string;
}

export interface Pillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
}

export interface IndustryNiche {
  id: string;
  name: string;
  tagline: string;
  description: string;
  creatorTypes: string[];
  sampleFormats: string[];
  focusPlatform: string;
}

export interface InquiryFormData {
  fullName: string;
  brandName: string;
  email: string;
  platform: 'YouTube' | 'TikTok' | 'Both' | 'Undecided';
  budgetRange: string;
  message: string;
}
