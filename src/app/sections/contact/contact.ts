import { Component, inject } from '@angular/core';
import { ContactService } from '../../core/services/contact.service';
import { LanguageService } from '../../core/services/language.service';
import { Icon } from '../../shared/icon/icon';
import { RevealOnScrollDirective } from '../../shared/reveal-on-scroll/reveal-on-scroll.directive';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-contact',
  imports: [SectionHeading, Icon, RevealOnScrollDirective],
  templateUrl: './contact.html',
})
export class Contact {
  protected readonly lang = inject(LanguageService);
  protected readonly contact = inject(ContactService);

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.contact.submitForm(event.target as HTMLFormElement);
  }
}
