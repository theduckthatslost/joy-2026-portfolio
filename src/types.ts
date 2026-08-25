export interface MultiStyleSegment {
  text: string;
  className?: string;
}

export interface FeatureCheckItem {
  text: string;
}

export interface FeatureCardData {
  id: string;
  number?: string;
  title?: string;
  iconUrl?: string;
  videoUrl?: string;
  bottomText?: string;
  items?: string[];
  learnMoreUrl?: string;
}

export interface ExperienceItem {
  id: string;
  indexNumber: string;
  company: string;
  role: string;
  period?: string;
  location?: string;
  metricsBadge?: string;
  highlights: string[];
  skills: string[];
}
