import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { controlError } from '../../../../shared/forms/control-error';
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
  readonly submitted = output<LoginCredentials>();

  protected readonly controlError = controlError;

  protected readonly messages = {
    identifier: {
      required: 'Informe seu email ou usuário.',
      pattern: 'Informe seu email ou usuário.',
    },
    password: { required: 'Informe sua senha.' },
  };

  protected readonly form = inject(NonNullableFormBuilder).group({
    identifier: ['', [Validators.required, Validators.pattern(/\S/)]],
    password: ['', Validators.required],
    rememberMe: [false],
  });

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitted.emit(this.form.getRawValue());
  }
}
