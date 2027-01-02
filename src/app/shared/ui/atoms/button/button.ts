import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'button[appButton], a[appButton]',
  template: '<ng-content />',
  styleUrl: './button.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.outline]': "variant() === 'outline'" },
})
export class Button {
  readonly variant = input<'primary' | 'outline'>('primary');
}
