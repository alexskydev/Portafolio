import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { PortfolioService } from '../../core/services/portfolio.service';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-site-footer',
  imports: [Icon],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.scss',
})
export class SiteFooter {
  protected readonly lang = inject(LanguageService);
  private readonly portfolio = inject(PortfolioService);
  protected readonly profile = this.portfolio.profile;
  protected readonly githubUrl = this.portfolio.socialUrl('github') ?? '';
  protected readonly linkedinUrl = this.portfolio.socialUrl('linkedin') ?? '';
  protected readonly year = new Date().getFullYear();
}
