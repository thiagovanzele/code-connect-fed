import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { Icon, IconName } from '../../atoms/icon/icon';

@Component({
  selector: 'app-icon-counter',
  imports: [Icon],
  template: `<button
    type="button"
    [class.active]="active()"
    [attr.aria-pressed]="active()"
    [attr.aria-label]="label() + ': ' + count()"
    [title]="label()"
    (click)="pressed.emit()"
  >
    <app-icon [name]="icon()" />
    <span>{{ count() }}</span>
  </button>`,
  styleUrl: './icon-counter.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconCounter {
  readonly icon = input.required<IconName>();
  readonly count = input.required<number>();
  readonly label = input.required<string>();
  /** `null` quando o botão não liga e desliga. */
  readonly active = input<boolean | null>(null);
  readonly pressed = output<void>();
}
