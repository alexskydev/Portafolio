import type { TranslationKey } from '../data/translations';
import { IconName } from './icon-name';
import { SectionId } from './section-id';

export type Lang = 'es' | 'en';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface NavItem {
  id: SectionId;
  labelKey: TranslationKey;
  icon: IconName;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: IconName;
}

export interface ExperienceItem {
  company: string;
  companyUrl: string;
  logoUrl: string;
  logoWidth: string;
  role: LocalizedText;
  period: LocalizedText;
  location: LocalizedText;
  description: LocalizedText;
  tags: string[];
  type?: LocalizedText;
}

export interface SkillItem {
  name: string;
  level: number;
}

export interface SkillCategory {
  id: string;
  titleKey: TranslationKey;
  color: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: LocalizedText;
  image: string;
  url: string;
  repoUrl?: string;
  tags: string[];
  featured?: boolean;
  status?: LocalizedText;
  statusType?: 'development' | 'completed';
  year?: string;
  category?: LocalizedText;
  problem?: LocalizedText;
  result?: LocalizedText;
  features?: LocalizedText[];
}

export interface EducationItem {
  title: LocalizedText;
  institution: string;
  period: LocalizedText | string;
  badge?: LocalizedText;
  summary?: LocalizedText;
  certificateUrl?: string;
  highlights?: LocalizedText[];
}

export interface CourseItem {
  title: LocalizedText | string;
  institution: string;
  institutionUrl?: string;
  certificateUrl: string;
}

export interface ProfileInfo {
  name: string;
  firstName: string;
  lastName: string;
  role: LocalizedText;
  tagline: LocalizedText;
  location: LocalizedText;
  availability: LocalizedText;
  experienceYears: LocalizedText;
  email: string;
  phone: string;
  cvUrl: string;
  photoUrl: string;
  mainStack: string[];
  socialLinks: SocialLink[];
}

export interface AchievementItem {
  value: string;
  labelKey: TranslationKey;
  descriptionKey: TranslationKey;
  icon: IconName;
}

export interface AboutStat {
  valueKey?: TranslationKey;
  value?: string;
  labelKey: TranslationKey;
  detailKey: TranslationKey;
}

export interface TimelineItem {
  year: string;
  color: string;
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
}

export interface MethodologyItem {
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
}

export interface TestimonialItem {
  quoteKey: TranslationKey;
  author: string;
  company?: string;
  roleKey: TranslationKey;
  initials: string;
}

export interface WhyHireItem {
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  icon: IconName;
}

export interface ServiceItem {
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  icon: IconName;
}
