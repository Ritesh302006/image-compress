export type ToolCategoryId = 'pdf' | 'image' | 'utilities';

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolMeta {
  id: string;
  slug: string;
  name: string;
  shortTitle: string;
  category: ToolCategoryId;
  categoryLabel: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  keywords: string[];
  popular?: boolean;
  iconName: string;
  accentColor: string;
  supportedFormats: string[];
  features: string[];
  howToSteps: string[];
  explanatoryIntro: string[];
  privacyNote: string;
  faqs: ToolFaq[];
  relatedSlugs: string[];
}

export interface StaticPageMeta {
  slug: string;
  title: string;
  description: string;
  h1: string;
}
