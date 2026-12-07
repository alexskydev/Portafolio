export const SECTION_IDS = [
  'home',
  'experience',
  'achievements',
  'projects',
  'skills',
  'about',
  'education',
  'contact',
] as const;

export type SectionId = (typeof SECTION_IDS)[number];
