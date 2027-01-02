import { ChangeDetectionStrategy, Component, effect, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { applyServerErrors } from '../../../../shared/forms/apply-server-errors';
import { controlError } from '../../../../shared/forms/control-error';
import { ApiError } from '../../../../shared/http/api-error';
import { Checkbox } from '../../../../shared/ui/atoms/checkbox/checkbox';
import { Input } from '../../../../shared/ui/atoms/input/input';
import { CheckboxField } from '../../../../shared/ui/molecules/checkbox-field/checkbox-field';
import { FormField } from '../../../../shared/ui/molecules/form-field/form-field';
import { SignupData } from '../../models/signup-data';
import { AuthForm } from '../auth-form/auth-form';

@Component({
  selector: 'app-signup-form',
  imports: [ReactiveFormsModule, AuthForm, Checkbox, CheckboxField, FormField, Input],
  templateUrl: './signup-form.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignupForm {
  readonly pending = input(false);
  readonly error = input<ApiError | null>(null);
  readonly submitted = output<SignupData>();

  protected readonly controlError = controlError;

  protected readonly messages = {
    name: {
      required: 'Informe seu nome.',
      pattern: 'Informe seu nome.',
      maxlength: 'O nome deve ter no máximo 255 caracteres.',
    },
    email: {
      required: 'Informe seu email.',
      email: 'Informe um email válido.',
      maxlength: 'O email deve ter no máximo 255 caracteres.',
    },
    password: {
      required: 'Informe uma senha.',
      minlength: 'A senha deve ter no mínimo 8 caracteres.',
    },
  };

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(255)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(255)]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    rememberMe: [false],
  });

  constructor() {
    effect(() => applyServerErrors(this.form, this.error()?.fields ?? {}));
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitted.emit(this.form.getRawValue());
  }
}
