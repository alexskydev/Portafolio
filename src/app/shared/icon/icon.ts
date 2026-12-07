import { Component, input } from '@angular/core';
import { IconName } from '../../core/models/icon-name';

export type { IconName };

@Component({
  selector: 'app-icon',
  templateUrl: './icon.html',
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly size = input(20);
}
