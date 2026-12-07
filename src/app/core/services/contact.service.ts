import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, inject } from '@angular/core';
import { mailtoUrl, readContactForm, whatsappUrl, type ContactMessage } from '../utils/contact-links';
import { LanguageService } from './language.service';
import { PortfolioService } from './portfolio.service';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly lang = inject(LanguageService);
  private readonly portfolio = inject(PortfolioService);

  readonly emailLink = computed(() =>
    mailtoUrl(this.portfolio.profile.email, this.lang.t('email_subject'), this.lang.t('email_body')),
  );

  readonly whatsappLink = computed(() =>
    whatsappUrl(this.portfolio.profile.phone, this.lang.t('whatsapp_text')),
  );

  readonly socialLinks = this.portfolio.profile.socialLinks;

  submitForm(form: HTMLFormElement): void {
    this.openMailto(this.buildMessage(readContactForm(form)));
  }

  private buildMessage({ name, email, message }: ContactMessage): { subject: string; body: string } {
    return {
      subject: `${this.lang.t('email_subject')} — ${name}`,
      body: `${message}\n\n— ${name} (${email})`,
    };
  }

  private openMailto({ subject, body }: { subject: string; body: string }): void {
    if (!isPlatformBrowser(this.platformId)) return;
    window.location.href = mailtoUrl(this.portfolio.profile.email, subject, body);
  }
}
