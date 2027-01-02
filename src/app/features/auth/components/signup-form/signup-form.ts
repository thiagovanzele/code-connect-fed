import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { controlError } from '../../../../shared/forms/control-error';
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
  readonly submitted = output<SignupData>();

  protected readonly controlError = controlError;

  protected readonly messages = {
    name: { required: 'Informe seu nome.', pattern: 'Informe seu nome.' },
    email: { required: 'Informe seu email.', email: 'Informe um email válido.' },
    password: { required: 'Informe uma senha.' },
  };

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.email]],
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
