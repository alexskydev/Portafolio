import { Injectable } from '@angular/core';
import {
  ABOUT_STATS,
  ABOUT_PARAGRAPHS,
  ACHIEVEMENTS,
  COURSES,
  EDUCATION,
  EXPERIENCES,
  INTERESTS,
  METHODOLOGY,
  NAV_ITEMS,
  PROFILE,
  PROJECTS,
  SERVICES,
  SKILL_CATEGORIES,
  TESTIMONIALS,
  TIMELINE,
  WHY_HIRE,
} from '../data/portfolio.data';
import { IconName } from '../models/icon-name';
import { SectionId } from '../models/section-id';

@Injectable({ providedIn: 'root' })
export class PortfolioService {
  readonly profile = PROFILE;
  readonly navItems = NAV_ITEMS;
  readonly sectionIds: readonly SectionId[] = NAV_ITEMS.map((item) => item.id);
  readonly achievements = ACHIEVEMENTS;
  readonly experiences = EXPERIENCES;
  readonly projects = PROJECTS;
  readonly skillCategories = SKILL_CATEGORIES;
  readonly aboutParagraphs = ABOUT_PARAGRAPHS;
  readonly aboutStats = ABOUT_STATS;
  readonly timeline = TIMELINE;
  readonly methodology = METHODOLOGY;
  readonly interests = INTERESTS;
  readonly education = EDUCATION;
  readonly courses = COURSES;
  readonly testimonials = TESTIMONIALS;
  readonly whyHire = WHY_HIRE;
  readonly services = SERVICES;

  socialUrl(icon: IconName): string | undefined {
    return this.profile.socialLinks.find((link) => link.icon === icon)?.url;
  }
}
