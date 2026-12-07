import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { SectionId } from '../models/section-id';

@Injectable({ providedIn: 'root' })
export class ScrollSpyService {
  private readonly platformId = inject(PLATFORM_ID);
  private initialized = false;
  private abort?: AbortController;

  readonly activeSection = signal<SectionId>('home');
  readonly showBackToTop = signal(false);

  init(sectionIds: readonly SectionId[]): void {
    if (!isPlatformBrowser(this.platformId) || this.initialized) return;
    this.initialized = true;

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);

    const update = () => {
      this.showBackToTop.set(window.scrollY > 400);
      const scrollPosition = window.scrollY + 120;
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 150;

      if (nearBottom && sections.length) {
        this.activeSection.set(sections[sections.length - 1].id as SectionId);
        return;
      }

      let current = (sections[0]?.id as SectionId | undefined) ?? 'home';
      sections.forEach((section) => {
        if (scrollPosition >= section.offsetTop) current = section.id as SectionId;
      });
      this.activeSection.set(current);
    };

    this.abort = new AbortController();
    window.addEventListener('scroll', update, { passive: true, signal: this.abort.signal });
    update();
  }

  destroy(): void {
    this.abort?.abort();
    this.initialized = false;
  }

  scrollTo(sectionId: SectionId): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const section = document.getElementById(sectionId);
    if (!section) return;
    this.activeSection.set(sectionId);
    window.scrollTo({ top: section.offsetTop - 80, behavior: 'smooth' });
  }

  scrollToTop(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.activeSection.set('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
