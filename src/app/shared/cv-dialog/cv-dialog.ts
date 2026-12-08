import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  PLATFORM_ID,
  effect,
  inject,
} from '@angular/core';
import {
  CV_CERTIFICATIONS,
  CV_EDUCATION,
  CV_EXPERIENCES,
  CV_INTERESTS,
  CV_PROJECTS,
  CV_PUBLICATIONS,
  CV_ROLE_TITLE,
  CV_SKILL_COLUMNS,
  CV_STACK_LINE,
  CV_SUMMARY,
  CV_WEBSITE,
} from '../../core/data/cv.data';
import { CvDialogService } from '../../core/services/cv-dialog.service';
import { CvPrintService } from '../../core/services/cv-print.service';
import { LanguageService } from '../../core/services/language.service';
import { PortfolioService } from '../../core/services/portfolio.service';
import {
  displayUrlLabel,
  formatPhoneDisplay,
  whatsappHref,
} from '../../core/utils/contact-links';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-cv-dialog',
  imports: [Icon],
  templateUrl: './cv-dialog.html',
  host: {
    style: 'display: contents',
  },
})
export class CvDialog {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly cvDialog = inject(CvDialogService);
  private readonly cvPrint = inject(CvPrintService);
  protected readonly lang = inject(LanguageService);
  private readonly portfolio = inject(PortfolioService);

  protected readonly open = this.cvDialog.open;
  protected readonly profile = this.portfolio.profile;

  protected readonly summary = CV_SUMMARY;
  protected readonly experiences = CV_EXPERIENCES;
  protected readonly skillColumns = CV_SKILL_COLUMNS;
  protected readonly projects = CV_PROJECTS;
  protected readonly publications = CV_PUBLICATIONS;
  protected readonly education = CV_EDUCATION;
  protected readonly certifications = CV_CERTIFICATIONS;
  protected readonly interests = CV_INTERESTS;
  protected readonly stackLine = CV_STACK_LINE;
  protected readonly roleShort = CV_ROLE_TITLE;
  protected readonly websiteUrl = CV_WEBSITE.url;
  protected readonly websiteLabel = CV_WEBSITE.label;

  protected readonly githubUrl = this.portfolio.socialUrl('github') ?? '';
  protected readonly linkedinUrl = this.portfolio.socialUrl('linkedin') ?? '';

  constructor() {
    const destroyRef = inject(DestroyRef);

    if (isPlatformBrowser(this.platformId)) {
      document.body.appendChild(this.host.nativeElement);
    }

    effect((onCleanup) => {
      if (!isPlatformBrowser(this.platformId) || !this.open()) return;
      const previous = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      onCleanup(() => {
        document.body.style.overflow = previous;
      });
    });

    destroyRef.onDestroy(() => {
      if (!isPlatformBrowser(this.platformId)) return;
      document.body.style.overflow = '';
      this.host.nativeElement.remove();
    });
  }

  @HostListener('document:keydown.escape')
  protected closeOnEscape(): void {
    if (this.open()) this.close();
  }

  protected close(): void {
    this.cvDialog.hide();
  }

  protected downloadPdf(): void {
    this.cvPrint.downloadPdf();
  }

  protected phoneDisplay(): string {
    return formatPhoneDisplay(this.profile.phone);
  }

  protected phoneHref(): string {
    return whatsappHref(this.profile.phone);
  }

  protected linkedinLabel(): string {
    return displayUrlLabel(this.linkedinUrl);
  }

  protected githubLabel(): string {
    return displayUrlLabel(this.githubUrl);
  }
}
