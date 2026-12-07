import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  input,
  model,
  signal,
} from '@angular/core';
import { CourseItem } from '../../core/models/portfolio.models';
import { LanguageService } from '../../core/services/language.service';
import { PdfThumbDirective } from './pdf-thumb';

@Component({
  selector: 'app-certifications-dialog',
  imports: [PdfThumbDirective],
  templateUrl: './certifications-dialog.html',
  host: {
    style: 'display: contents',
  },
})
export class CertificationsDialog {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly host = inject(ElementRef<HTMLElement>);
  protected readonly lang = inject(LanguageService);

  readonly open = model(false);
  readonly courses = input.required<CourseItem[]>();
  protected readonly selected = signal<string | null>(null);

  protected readonly institutions = computed(() => {
    const groups = new Map<string, number>();
    for (const course of this.courses()) {
      groups.set(course.institution, (groups.get(course.institution) ?? 0) + 1);
    }
    return [...groups.entries()].map(([name, count]) => ({ name, count }));
  });

  protected readonly selectedCourses = computed(() => {
    const name = this.selected();
    return name ? this.courses().filter((course) => course.institution === name) : [];
  });

  constructor() {
    const destroyRef = inject(DestroyRef);

    // Keep modal outside hero stacking context (isolation / transforms)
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

    effect(() => {
      if (!this.open()) this.selected.set(null);
    });
  }

  @HostListener('document:keydown.escape')
  protected closeOnEscape(): void {
    if (!this.open()) return;
    if (this.selected()) {
      this.back();
      return;
    }
    this.close();
  }

  protected close(): void {
    this.open.set(false);
  }

  protected openInstitution(name: string): void {
    this.selected.set(name);
  }

  protected back(): void {
    this.selected.set(null);
  }

  protected countLabel(count: number): string {
    if (this.lang.lang() === 'en') return count === 1 ? '1 certificate' : `${count} certificates`;
    return count === 1 ? '1 certificado' : `${count} certificados`;
  }

  protected isImage(url: string): boolean {
    return /\.(png|jpe?g|webp)$/i.test(url);
  }
}
