import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** O controle projetado deve usar `fieldId` como `id` e `fieldId-error` em `aria-describedby`. */
@Component({
  selector: 'app-form-field',
  templateUrl: './form-field.html',
  styleUrl: './form-field.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormField {
  readonly label = input.required<string>();
  readonly fieldId = input.required<string>();
  readonly error = input<string | null>(null);
}
