import { Component, inject } from '@angular/core';
import { AboutStat } from '../../core/models/portfolio.models';
import { LanguageService } from '../../core/services/language.service';
import { PortfolioService } from '../../core/services/portfolio.service';
import { RevealOnScrollDirective } from '../../shared/reveal-on-scroll/reveal-on-scroll.directive';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-about',
  imports: [SectionHeading, RevealOnScrollDirective],
  templateUrl: './about.html',
})
export class About {
  protected readonly lang = inject(LanguageService);
  private readonly portfolio = inject(PortfolioService);
  protected readonly stats = this.portfolio.aboutStats;
  protected readonly timeline = this.portfolio.timeline;
  protected readonly methodology = this.portfolio.methodology;
  protected readonly interests = this.portfolio.interests;
  protected readonly paragraphs = this.portfolio.aboutParagraphs;

  protected statValue(stat: AboutStat): string {
    return stat.valueKey ? this.lang.t(stat.valueKey) : (stat.value ?? '');
  }
}
