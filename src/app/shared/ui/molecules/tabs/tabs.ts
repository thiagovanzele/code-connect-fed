import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

export interface TabOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-tabs',
  template: `@for (option of options(); track option.value) {
    <button
      type="button"
      [attr.aria-pressed]="option.value === current()"
      (click)="selected.emit(option.value)"
    >
      {{ option.label }}
    </button>
  }`,
  styleUrl: './tabs.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Tabs {
  readonly options = input.required<TabOption[]>();
  readonly current = input.required<string>();
  readonly selected = output<string>();
}
