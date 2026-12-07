import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { PortfolioService } from '../../core/services/portfolio.service';
import { Icon } from '../../shared/icon/icon';
import { RevealOnScrollDirective } from '../../shared/reveal-on-scroll/reveal-on-scroll.directive';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-experience',
  imports: [SectionHeading, Icon, RevealOnScrollDirective],
  templateUrl: './experience.html',
})
export class Experience {
  protected readonly lang = inject(LanguageService);
  protected readonly experiences = inject(PortfolioService).experiences;
}
