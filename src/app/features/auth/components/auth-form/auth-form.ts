import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { Button } from '../../../../shared/ui/atoms/button/button';
import { Icon } from '../../../../shared/ui/atoms/icon/icon';

/** Empilha os campos projetados; elementos com `formOptions` vão para a linha acima do botão. */
@Component({
  selector: 'form[appAuthForm]',
  imports: [Button, Icon],
  templateUrl: './auth-form.html',
  styleUrl: './auth-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthForm {
  readonly submitLabel = input.required<string>();
}
