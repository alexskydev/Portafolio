import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { PortfolioService } from '../../core/services/portfolio.service';
import { Icon } from '../../shared/icon/icon';
import { RevealOnScrollDirective } from '../../shared/reveal-on-scroll/reveal-on-scroll.directive';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-achievements',
  imports: [SectionHeading, Icon, RevealOnScrollDirective],
  templateUrl: './achievements.html',
})
export class Achievements {
  protected readonly lang = inject(LanguageService);
  protected readonly achievements = inject(PortfolioService).achievements;
}
