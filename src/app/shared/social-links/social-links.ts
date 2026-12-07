import { Component, input } from '@angular/core';
import { SocialLink } from '../../core/models/portfolio.models';
import { Icon } from '../icon/icon';

const ICON_SIZES = { sm: 18, md: 20, lg: 24 } as const;

@Component({
  selector: 'app-social-links',
  imports: [Icon],
  templateUrl: './social-links.html',
})
export class SocialLinks {
  readonly links = input.required<SocialLink[]>();
  readonly size = input<'sm' | 'md' | 'lg'>('md');

  protected iconSize(): number {
    return ICON_SIZES[this.size()];
  }
}
