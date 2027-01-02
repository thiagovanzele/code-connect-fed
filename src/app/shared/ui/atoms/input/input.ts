import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

@Component({
  selector: 'input[appInput], textarea[appInput]',
  template: '',
  styleUrl: './input.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.aria-invalid]': 'invalid()' },
})
export class Input {
  readonly invalid = input(false, { transform: booleanAttribute });
}
