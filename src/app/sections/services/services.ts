import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { PortfolioService } from '../../core/services/portfolio.service';
import { ScrollSpyService } from '../../core/services/scroll-spy.service';
import { Icon } from '../../shared/icon/icon';
import { RevealOnScrollDirective } from '../../shared/reveal-on-scroll/reveal-on-scroll.directive';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-services',
  imports: [SectionHeading, Icon, RevealOnScrollDirective],
  templateUrl: './services.html',
})
export class Services {
  protected readonly lang = inject(LanguageService);
  private readonly scrollSpy = inject(ScrollSpyService);
  protected readonly services = inject(PortfolioService).services;

  protected goToContact(): void {
    this.scrollSpy.scrollTo('contact');
  }
}
