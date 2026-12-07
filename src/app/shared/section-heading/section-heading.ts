import { Component, inject, input } from '@angular/core';
import { TranslationKey } from '../../core/data/translations';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-section-heading',
  templateUrl: './section-heading.html',
})
export class SectionHeading {
  readonly titleKey = input.required<TranslationKey>();
  readonly subtitleKey = input<TranslationKey | undefined>(undefined);
  readonly prefix = input('/');
  protected readonly lang = inject(LanguageService);
}
