import { Component, inject } from '@angular/core';
import { SectionId } from '../../core/models/section-id';
import { LanguageService } from '../../core/services/language.service';
import { PortfolioService } from '../../core/services/portfolio.service';
import { ScrollSpyService } from '../../core/services/scroll-spy.service';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-section-nav',
  imports: [Icon],
  templateUrl: './section-nav.html',
  styleUrl: './section-nav.scss',
})
export class SectionNav {
  protected readonly lang = inject(LanguageService);
  protected readonly scrollSpy = inject(ScrollSpyService);
  protected readonly navItems = inject(PortfolioService).navItems;

  navigate(sectionId: SectionId): void {
    this.scrollSpy.scrollTo(sectionId);
  }

  scrollTop(): void {
    this.scrollSpy.scrollToTop();
  }
}
