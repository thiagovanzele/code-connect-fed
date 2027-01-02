import { AbstractControl } from '@angular/forms';

/** Mensagem do primeiro validador que falhou, na ordem de `messages`, depois que o campo foi tocado. */
export function controlError(
  control: AbstractControl,
  messages: Record<string, string>,
): string | null {
  if (!control.touched) {
    return null;
  }

  const failed = Object.keys(messages).find((validator) => control.hasError(validator));
  return failed ? messages[failed] : null;
}
