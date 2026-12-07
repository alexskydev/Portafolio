import { isPlatformBrowser } from '@angular/common';
import { DOCUMENT, Injectable, PLATFORM_ID, inject } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  constructor() {
    const document = inject(DOCUMENT);
    const platformId = inject(PLATFORM_ID);
    if (isPlatformBrowser(platformId)) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }
}
