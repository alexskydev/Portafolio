import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { RevealOnScrollDirective } from '../../shared/reveal-on-scroll/reveal-on-scroll.directive';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-blog',
  imports: [SectionHeading, RevealOnScrollDirective],
  templateUrl: './blog.html',
})
export class Blog {
  protected readonly lang = inject(LanguageService);
}
