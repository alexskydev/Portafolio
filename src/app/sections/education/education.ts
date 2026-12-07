import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { PortfolioService } from '../../core/services/portfolio.service';
import { Icon } from '../../shared/icon/icon';
import { RevealOnScrollDirective } from '../../shared/reveal-on-scroll/reveal-on-scroll.directive';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-education',
  imports: [SectionHeading, Icon, RevealOnScrollDirective],
  templateUrl: './education.html',
})
export class Education {
  protected readonly lang = inject(LanguageService);
  private readonly portfolio = inject(PortfolioService);
  protected readonly education = this.portfolio.education;

  protected downloadCertLabel(): string {
    return this.lang.t('btn_download_cert');
  }
}
