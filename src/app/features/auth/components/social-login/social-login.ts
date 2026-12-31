import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { Divider } from '../../../../shared/ui/molecules/divider/divider';
import { SocialButton } from '../../../../shared/ui/molecules/social-button/social-button';

export type SocialProvider = 'github' | 'gmail';

@Component({
  selector: 'app-social-login',
  imports: [Divider, SocialButton],
  templateUrl: './social-login.html',
  styleUrl: './social-login.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SocialLogin {
  readonly dividerText = input.required<string>();
  readonly providerSelected = output<SocialProvider>();
}
