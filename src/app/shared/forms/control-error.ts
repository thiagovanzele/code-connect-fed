import { AbstractControl } from '@angular/forms';

/**
 * Mensagem do erro do campo, depois que ele foi tocado: a do servidor (`applyServerErrors`) ou a do
 * primeiro validador que falhou, na ordem de `messages`.
 */
export function controlError(
  control: AbstractControl,
  messages: Record<string, string>,
): string | null {
  if (!control.touched) {
    return null;
  }

  if (control.hasError('server')) {
    return control.getError('server');
  }

  const failed = Object.keys(messages).find((validator) => control.hasError(validator));
  return failed ? messages[failed] : null;
}
