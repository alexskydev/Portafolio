import { Component, inject, signal } from '@angular/core';
import { CvDialogService } from '../../core/services/cv-dialog.service';
import { LanguageService } from '../../core/services/language.service';
import { PortfolioService } from '../../core/services/portfolio.service';
import { ScrollSpyService } from '../../core/services/scroll-spy.service';
import { CertificationsDialog } from '../../shared/certifications-dialog/certifications-dialog';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-hero',
  imports: [Icon, CertificationsDialog],
  templateUrl: './hero.html',
})
export class Hero {
  protected readonly lang = inject(LanguageService);
  private readonly scrollSpy = inject(ScrollSpyService);
  private readonly portfolio = inject(PortfolioService);
  private readonly cvDialog = inject(CvDialogService);
  protected readonly profile = this.portfolio.profile;
  protected readonly courses = this.portfolio.courses;
  protected readonly githubUrl = this.portfolio.socialUrl('github') ?? '';
  protected readonly linkedinUrl = this.portfolio.socialUrl('linkedin') ?? '';
  protected readonly certsOpen = signal(false);

  protected scrollToProjects(): void {
    this.scrollSpy.scrollTo('projects');
  }

  protected openCv(): void {
    this.cvDialog.show();
  }
}
