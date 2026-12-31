import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'a[appTextLink], button[appTextLink]',
  template: '<ng-content />',
  styleUrl: './text-link.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'variant()' },
})
export class TextLink {
  readonly variant = input<'underline' | 'accent'>('underline');
}
