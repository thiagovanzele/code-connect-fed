import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  booleanAttribute,
  input,
  output,
  viewChild,
} from '@angular/core';

import { Icon } from '../../atoms/icon/icon';

@Component({
  selector: 'app-search-box',
  imports: [Icon],
  templateUrl: './search-box.html',
  styleUrl: './search-box.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchBox {
  readonly value = input('');
  readonly placeholder = input('Digite o que você procura');
  readonly focusOnInit = input(false, { transform: booleanAttribute });
  /** Emitido a cada tecla. */
  readonly termChange = output<string>();
  /** Emitido no Enter. */
  readonly submitted = output<string>();

  private readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');

  constructor() {
    afterNextRender(() => {
      if (this.focusOnInit()) {
        this.field().nativeElement.focus();
      }
    });
  }
}
