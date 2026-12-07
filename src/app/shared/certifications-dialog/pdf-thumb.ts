import { Directive, ElementRef, effect, inject, input } from '@angular/core';

let pdfjsPromise: Promise<typeof import('pdfjs-dist')> | null = null;

function loadPdfjs(): Promise<typeof import('pdfjs-dist')> {
  pdfjsPromise ??= import('pdfjs-dist').then((pdfjs) => {
    pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
    return pdfjs;
  });
  return pdfjsPromise;
}

let activeRenders = 0;
const waitQueue: Array<() => void> = [];

function whenReady(): Promise<void> {
  if (activeRenders < 2) {
    activeRenders += 1;
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    waitQueue.push(() => {
      activeRenders += 1;
      resolve();
    });
  });
}

function releaseSlot(): void {
  activeRenders -= 1;
  waitQueue.shift()?.();
}

@Directive({
  selector: 'canvas[appPdfThumb]',
})
export class PdfThumbDirective {
  readonly src = input.required<string>({ alias: 'appPdfThumb' });
  private readonly canvasRef = inject<ElementRef<HTMLCanvasElement>>(ElementRef);

  constructor() {
    effect((onCleanup) => {
      const url = this.src();
      const canvas = this.canvasRef.nativeElement;
      let cancelled = false;
      onCleanup(() => {
        cancelled = true;
      });
      canvas.hidden = true;
      void this.paint(url, canvas, () => cancelled);
    });
  }

  private async paint(url: string, canvas: HTMLCanvasElement, isCancelled: () => boolean): Promise<void> {
    await whenReady();
    let acquired = true;
    try {
      const pdfjs = await loadPdfjs();
      if (isCancelled()) return;
      const pdf = await pdfjs.getDocument({ url }).promise;
      try {
        if (isCancelled()) return;
        const page = await pdf.getPage(1);
        const base = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({ scale: 280 / base.width });
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        await page.render({ canvas, viewport }).promise;
        if (!isCancelled()) canvas.hidden = false;
      } finally {
        await pdf.cleanup();
      }
    } catch {
      canvas.hidden = true;
    } finally {
      if (acquired) releaseSlot();
    }
  }
}
