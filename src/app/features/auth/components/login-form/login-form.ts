import { ChangeDetectionStrategy, Component, effect, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { applyServerErrors } from '../../../../shared/forms/apply-server-errors';
import { controlError } from '../../../../shared/forms/control-error';
import { ApiError } from '../../../../shared/http/api-error';
import { Checkbox } from '../../../../shared/ui/atoms/checkbox/checkbox';
import { Input } from '../../../../shared/ui/atoms/input/input';
import { TextLink } from '../../../../shared/ui/atoms/text-link/text-link';
import { CheckboxField } from '../../../../shared/ui/molecules/checkbox-field/checkbox-field';
import { FormField } from '../../../../shared/ui/molecules/form-field/form-field';
import { LoginCredentials } from '../../models/login-credentials';
import { AuthForm } from '../auth-form/auth-form';

@Component({
  selector: 'app-login-form',
  imports: [ReactiveFormsModule, AuthForm, Checkbox, CheckboxField, FormField, Input, TextLink],
  templateUrl: './login-form.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginForm {
  readonly pending = input(false);
  readonly error = input<ApiError | null>(null);
  readonly submitted = output<LoginCredentials>();

  protected readonly controlError = controlError;

  protected readonly messages = {
    email: { required: 'Informe seu email.', email: 'Informe um email válido.' },
    password: { required: 'Informe sua senha.' },
  };

  protected readonly form = inject(NonNullableFormBuilder).group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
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
