import { Injectable, inject } from '@angular/core';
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
  CvCertification,
  CvEducationEntry,
  CvExperienceEntry,
  CvProjectEntry,
  CvPublication,
  CvSkillGroup,
} from '../data/cv.data';
import { LocalizedText } from '../models/portfolio.models';
import { displayUrlLabel, formatPhoneDisplay } from '../utils/contact-links';
import { LanguageService } from './language.service';
import { PortfolioService } from './portfolio.service';
import { CV_PRINT_STYLES } from './cv-print.styles';

type Loc = LocalizedText | string;

@Injectable({ providedIn: 'root' })
export class CvPrintService {
  private readonly lang = inject(LanguageService);
  private readonly portfolio = inject(PortfolioService);

  /** Opens a print-ready HTML preview with a Download PDF button (same content as the modal). */
  downloadPdf(): void {
    const html = this.buildHtml();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, '_blank');
    if (!win) {
      URL.revokeObjectURL(url);
      return;
    }
    win.addEventListener('beforeunload', () => URL.revokeObjectURL(url));
    setTimeout(() => URL.revokeObjectURL(url), 120_000);
  }

  private buildHtml(): string {
    const profile = this.portfolio.profile;
    const phone = formatPhoneDisplay(profile.phone);
    const linkedin = this.labelForSocial('linkedin');
    const github = this.labelForSocial('github');
    const photo = new URL(profile.photoUrl, window.location.origin).href;
    const isEs = this.lang.lang() === 'es';
    const downloadLabel = isEs ? 'Descargar PDF' : 'Download PDF';
    const hint = isEs
      ? 'O presiona Ctrl+P y selecciona "Guardar como PDF"'
      : 'Or press Ctrl+P and choose "Save as PDF"';

    return `<!DOCTYPE html>
<html lang="${this.lang.lang()}">
<head>
  <meta charset="utf-8" />
  <title>CV - ${this.esc(profile.name)}</title>
  <style>${CV_PRINT_STYLES}</style>
</head>
<body>
  <div class="toolbar">
    <button class="download-btn" type="button" onclick="window.print()">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <path d="M12 3v12"></path>
        <path d="m7 10 5 5 5-5"></path>
        <path d="M5 21h14"></path>
      </svg>
      ${this.esc(downloadLabel)}
    </button>
    <span class="hint">${this.esc(hint)}</span>
  </div>

  <main class="sheet">
    <header class="hero">
      <img class="photo" src="${this.esc(photo)}" alt="${this.esc(profile.name)}" />
      <div>
        <h1>${this.esc(profile.name)}</h1>
        <p class="role">${this.esc(CV_ROLE_TITLE)}</p>
        <p class="stack">${this.esc(CV_STACK_LINE)}</p>
        <div class="contacts">
          <span>${this.esc(profile.email)}</span>
          <span>${this.esc(phone)}</span>
          ${linkedin ? `<span>${this.esc(linkedin)}</span>` : ''}
          ${github ? `<span>${this.esc(github)}</span>` : ''}
          <span>${this.esc(CV_WEBSITE.label)}</span>
          <span>${this.tx(profile.location)}</span>
        </div>
      </div>
    </header>

    <section class="section">
      <h2>${this.t('cv_summary')}</h2>
      ${CV_SUMMARY.map((p) => `<p class="body">${this.tx(p)}</p>`).join('')}
      <p class="body" style="color:var(--em);font-weight:650">${this.tx(profile.availability)}.</p>
    </section>

    <section class="section">
      <h2>${this.t('cv_experience')}</h2>
      ${CV_EXPERIENCES.map((job) => this.renderExperience(job)).join('')}
    </section>

    <section class="section">
      <h2>${this.t('cv_skills')}</h2>
      <div class="skills">${this.renderSkills(CV_SKILL_COLUMNS)}</div>
    </section>

    <section class="section">
      <h2>${this.t('cv_projects')}</h2>
      ${CV_PROJECTS.map((p) => this.renderProject(p)).join('')}
    </section>

    <section class="section">
      <h2>${this.t('cv_publications')}</h2>
      ${CV_PUBLICATIONS.map((item) => this.renderPublication(item)).join('')}
    </section>

    <section class="section split">
      <div>
        <h2>${this.t('cv_education')}</h2>
        ${CV_EDUCATION.map((item) => this.renderEducation(item)).join('')}
      </div>
      <div>
        <h2>${this.t('cv_languages')}</h2>
        <p class="body"><strong>${this.t('cv_lang_es')}:</strong> ${this.t('cv_lang_es_level')}</p>
        <p class="body"><strong>${this.t('cv_lang_en')}:</strong> ${this.t('cv_lang_en_level')}</p>

        <h2 style="margin-top:1rem">${this.t('cv_certifications')}</h2>
        ${CV_CERTIFICATIONS.map((c) => this.renderCertification(c)).join('')}

        <h2 style="margin-top:1rem">${this.t('cv_interests')}</h2>
        <div class="chips">${this.renderChips(CV_INTERESTS, true)}</div>
      </div>
    </section>
  </main>
</body>
</html>`;
  }

  private renderExperience(job: CvExperienceEntry): string {
    const groups = job.groups
      .map(
        (g) => `
          <p class="group">${this.tx(g.title)}:</p>
          <ul class="bullets">${g.bullets.map((b) => `<li>${this.tx(b)}</li>`).join('')}</ul>`,
      )
      .join('');

    return `
      <article class="entry">
        <div class="entry-head">
          <div>
            <h3>${this.tx(job.role)}</h3>
            <p class="company">${this.tx(job.meta)}</p>
          </div>
          <div class="aside">
            <span class="period">${this.tx(job.period)}</span>
            ${job.duration ? `<span class="duration">${this.tx(job.duration)}</span>` : ''}
          </div>
        </div>
        <p class="italic">${this.tx(job.summary)}</p>
        ${groups}
        <div class="chips">${this.renderChips(job.tags)}</div>
      </article>`;
  }

  private renderSkills(columns: CvSkillGroup[][]): string {
    return columns
      .map(
        (col) => `
      <div class="skills-col">
        ${col
          .map(
            (g) => `
        <div class="skill">
          <p class="skill-title">${this.tx(g.title)}</p>
          <p class="skill-items">${g.items.map((i) => this.tx(i)).join(' · ')}</p>
        </div>`,
          )
          .join('')}
      </div>`,
      )
      .join('');
  }

  private renderProject(p: CvProjectEntry): string {
    return `
      <article class="entry">
        <div class="entry-head">
          <h3>${this.esc(p.title)}</h3>
          <p class="company role-right">${this.tx(p.role)}</p>
        </div>
        <div class="badges">${p.badges.map((b) => `<span class="badge">${this.tx(b)}</span>`).join('')}</div>
        <p class="body soft">${this.tx(p.description)}</p>
        <p class="body soft"><span class="label">${this.t('cv_problem')}:</span> ${this.tx(p.problem)}</p>
        <div class="chips">${this.renderChips(p.tags)}</div>
        <ul class="bullets">${p.features.map((f) => `<li>${this.tx(f)}</li>`).join('')}</ul>
        <p class="body soft"><span class="label">${this.t('cv_result')}:</span> ${this.tx(p.result)}</p>
      </article>`;
  }

  private renderPublication(item: CvPublication): string {
    return `
      <article class="entry">
        <div class="entry-head">
          <div>
            <h3>${this.tx(item.title)}</h3>
            <p class="company">${this.tx(item.source)}</p>
          </div>
          <span class="period">${this.tx(item.date)}</span>
        </div>
        <p class="body soft">${this.tx(item.description)}</p>
        <div class="chips">${this.renderChips(item.tags)}</div>
      </article>`;
  }

  private renderEducation(item: CvEducationEntry): string {
    const bullets = item.bullets.map((b) => `<li>${this.tx(b)}</li>`).join('');
    return `
      <article class="entry">
        <h3>${this.tx(item.title)}</h3>
        <p class="company">${this.esc(item.institution)}</p>
        <p class="meta-line">${this.tx(item.period)}</p>
        ${item.status ? `<span class="status">${this.tx(item.status)}</span>` : ''}
        ${bullets ? `<ul class="bullets">${bullets}</ul>` : ''}
      </article>`;
  }

  private renderCertification(c: CvCertification): string {
    return `
      <article class="cert">
        <h4>${this.tx(c.title)}</h4>
        <p class="company">${this.esc(c.issuer)}</p>
        <p class="body soft">${this.tx(c.description)}</p>
      </article>`;
  }

  private renderChips(items: string[], plain = false): string {
    const cls = plain ? 'chip plain' : 'chip';
    return items.map((item) => `<span class="${cls}">${this.esc(item)}</span>`).join('');
  }

  private labelForSocial(name: 'linkedin' | 'github'): string {
    const url = this.portfolio.socialUrl(name);
    return url ? displayUrlLabel(url) : '';
  }

  private t(key: Parameters<LanguageService['t']>[0]): string {
    return this.esc(this.lang.t(key));
  }

  /** Localize + escape once (safe for HTML text nodes / attributes). */
  private tx(text: Loc): string {
    const value = typeof text === 'string' ? text : this.lang.localize(text);
    return this.esc(value);
  }

  private esc(value: string): string {
    return value
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  }
}
