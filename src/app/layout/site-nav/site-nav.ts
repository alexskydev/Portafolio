import { Component, inject, signal } from '@angular/core';
import { SectionId } from '../../core/models/section-id';
import { LanguageService } from '../../core/services/language.service';
import { PortfolioService } from '../../core/services/portfolio.service';
import { ScrollSpyService } from '../../core/services/scroll-spy.service';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-site-nav',
  imports: [Icon],
  templateUrl: './site-nav.html',
  styleUrl: './site-nav.scss',
})
export class SiteNav {
  protected readonly lang = inject(LanguageService);
  protected readonly scrollSpy = inject(ScrollSpyService);
  private readonly portfolio = inject(PortfolioService);
  protected readonly menuItems = this.portfolio.navItems;
  protected readonly cvUrl = this.portfolio.profile.cvUrl;
  protected readonly mobileOpen = signal(false);

  navigate(sectionId: SectionId): void {
    this.scrollSpy.scrollTo(sectionId);
    this.mobileOpen.set(false);
  }

  toggleMobile(): void {
    this.mobileOpen.update((open) => !open);
  }
}
