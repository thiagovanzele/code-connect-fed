import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import {
  FormControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { Button } from '../../../../shared/ui/atoms/button/button';
import { Checkbox } from '../../../../shared/ui/atoms/checkbox/checkbox';
import { Icon } from '../../../../shared/ui/atoms/icon/icon';
import { Input } from '../../../../shared/ui/atoms/input/input';
import { TextLink } from '../../../../shared/ui/atoms/text-link/text-link';
import { CheckboxField } from '../../../../shared/ui/molecules/checkbox-field/checkbox-field';
import { FormField } from '../../../../shared/ui/molecules/form-field/form-field';
import { LoginCredentials } from '../../models/login-credentials';

@Component({
  selector: 'app-login-form',
  imports: [ReactiveFormsModule, Button, Checkbox, CheckboxField, FormField, Icon, Input, TextLink],
  templateUrl: './login-form.html',
  styleUrl: './login-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginForm {
  readonly submitted = output<LoginCredentials>();

  protected readonly form = inject(NonNullableFormBuilder).group({
    identifier: ['', [Validators.required, Validators.pattern(/\S/)]],
    password: ['', Validators.required],
    rememberMe: [false],
  });

  protected errorFor(control: FormControl<string>, message: string): string | null {
    return control.touched && control.invalid ? message : null;
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitted.emit(this.form.getRawValue());
  }
}
