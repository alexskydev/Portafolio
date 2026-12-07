import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { PortfolioService } from '../../core/services/portfolio.service';
import { RevealOnScrollDirective } from '../../shared/reveal-on-scroll/reveal-on-scroll.directive';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-skills',
  imports: [SectionHeading, RevealOnScrollDirective],
  templateUrl: './skills.html',
})
export class Skills {
  protected readonly lang = inject(LanguageService);
  protected readonly categories = inject(PortfolioService).skillCategories;
}
