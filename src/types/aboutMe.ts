export interface JourneyItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  summary: string;
  isPlaceholder?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  highlights: string[];
  isPlaceholder?: boolean;
}

export interface AboutMeData {
  name: string;
  handle: string;
  role: string;
  location: string;
  introduction: {
    headline: string;
    paragraphs: string[];
  };
  journey: JourneyItem[];
  interests: string[];
  currentlyExploring: string[];
  experience: ExperienceItem[];
  philosophy: {
    summary: string;
    principles: string[];
  };
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface WorkArea {
  area: string;
  detail: string;
}

export interface SocialLink {
  name: string;
  handle: string;
  href: string;
}
