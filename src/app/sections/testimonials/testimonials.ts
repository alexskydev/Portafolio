import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { PortfolioService } from '../../core/services/portfolio.service';
import { RevealOnScrollDirective } from '../../shared/reveal-on-scroll/reveal-on-scroll.directive';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-testimonials',
  imports: [SectionHeading, RevealOnScrollDirective],
  templateUrl: './testimonials.html',
})
export class Testimonials {
  protected readonly lang = inject(LanguageService);
  protected readonly testimonials = inject(PortfolioService).testimonials;
}
