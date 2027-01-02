import { FormGroup } from '@angular/forms';

/** Marca os campos recusados pelo servidor; o erro sai quando o campo é editado. */
export function applyServerErrors(form: FormGroup, fields: Record<string, string>): void {
  for (const [name, message] of Object.entries(fields)) {
    const control = form.get(name);
    control?.setErrors({ server: message });
    control?.markAsTouched();
  }
}
