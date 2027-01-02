import { ChangeDetectionStrategy, Component, input, linkedSignal } from '@angular/core';

const PLACEHOLDER = '/assets/posts/placeholder.png';

/** Imagem que cai no placeholder quando não há URL ou quando ela não carrega. */
@Component({
  selector: 'app-thumbnail',
  template: `<img
    [attr.loading]="lazy() ? 'lazy' : null"
    [src]="(!failed() && src()) || placeholder"
    [alt]="alt()"
    (error)="failed.set(true)"
  />`,
  styleUrl: './thumbnail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Thumbnail {
  readonly src = input.required<string | null>();
  readonly alt = input('');
  readonly lazy = input(false);

  protected readonly placeholder = PLACEHOLDER;
  protected readonly failed = linkedSignal({ source: this.src, computation: () => false });
}
