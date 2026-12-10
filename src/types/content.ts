export type Language = 'en' | 'gu' | 'hi';

export type PortfolioCategory =
  | 'all'
  | 'residential'
  | 'kitchen'
  | 'bedroom-living'
  | 'commercial';

export interface LocalizedText {
  en: string;
  gu: string;
  hi: string;
}

export interface ServiceDiscipline {
  id: string;
  anchorId: string;
  index: string;
  categoryKey: Exclude<PortfolioCategory, 'all'>;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  scopeNotes: {
    en: string[];
    gu: string[];
    hi: string[];
  };
  materialPalette: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  customizableNote: LocalizedText;
}

export interface PortfolioProject {
  id: string;
  title: LocalizedText;
  category: Exclude<PortfolioCategory, 'all'>;
  categoryLabel: LocalizedText;
  locationLabel: LocalizedText;
  conceptStatus: LocalizedText;
  summary: LocalizedText;
  materials: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
}

export interface TransformationProject {
  id: string;
  title: LocalizedText;
  spaceType: LocalizedText;
  layoutStyle: LocalizedText;
  summary: LocalizedText;
  beforeLabel: LocalizedText;
  afterLabel: LocalizedText;
  beforeImage: string;
  beforeBlueprintType?: 'kitchen' | 'bedroom';
  afterImage: string;
  beforeAlt: LocalizedText;
  afterAlt: LocalizedText;
  highlights: {
    en: string[];
    gu: string[];
    hi: string[];
  };
}

export interface PillarItem {
  index: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ProcessStep {
  step: string;
  title: LocalizedText;
  durationHint: LocalizedText;
  description: LocalizedText;
}

export interface TestimonialPlaceholder {
  id: string;
  slotLabel: LocalizedText;
  spaceTag: LocalizedText;
  placeholderQuote: LocalizedText;
  attributionNote: LocalizedText;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}
