import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

import { Icon } from '../icon/icon';

@Component({
  selector: 'button[appTag], span[appTag]',
  imports: [Icon],
  template: `<ng-content />
    @if (selected()) {
      <app-icon name="close" />
    }`,
  styleUrl: './tag.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.selected]': 'selected()' },
})
export class Tag {
  readonly selected = input(false, { transform: booleanAttribute });
}
