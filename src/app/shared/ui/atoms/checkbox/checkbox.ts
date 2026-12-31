import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'input[type=checkbox][appCheckbox]',
  template: '',
  styleUrl: './checkbox.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Checkbox {}
