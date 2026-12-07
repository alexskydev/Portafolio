import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { TRANSLATIONS, type TranslationKey } from '../data/translations';
import { Lang, LocalizedText } from '../models/portfolio.models';

const LANG_STORAGE_KEY = 'lang';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly platformId = inject(PLATFORM_ID);
  readonly lang = signal<Lang>(this.readStoredLang());

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.lang = this.lang();
    }
  }

  toggle(): void {
    this.set(this.lang() === 'es' ? 'en' : 'es');
  }

  set(lang: Lang): void {
    this.lang.set(lang);
    if (!isPlatformBrowser(this.platformId)) return;
    localStorage.setItem(LANG_STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }

  t(key: TranslationKey): string {
    return TRANSLATIONS[this.lang()][key];
  }

  localize(value: LocalizedText | string | undefined): string {
    if (value == null) return '';
    return typeof value === 'string' ? value : value[this.lang()];
  }

  otherLangLabel(): string {
    return this.lang() === 'es' ? 'EN' : 'ES';
  }

  private readStoredLang(): Lang {
    if (!isPlatformBrowser(this.platformId)) return 'es';
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'en' || saved === 'es' ? saved : 'es';
  }
}
