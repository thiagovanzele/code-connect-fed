import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Inicial do nome no lugar da foto. */
@Component({
  selector: 'app-avatar',
  template: '{{ initial() }}',
  styleUrl: './avatar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class Avatar {
  readonly name = input.required<string>();

  protected readonly initial = computed(() => [...this.name().trim()][0]?.toUpperCase() ?? '');
}
