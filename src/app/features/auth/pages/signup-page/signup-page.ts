import { ChangeDetectionStrategy, Component } from '@angular/core';

import { AuthLayout } from '../../components/auth-layout/auth-layout';
import { AuthRedirect } from '../../components/auth-redirect/auth-redirect';
import { SignupForm } from '../../components/signup-form/signup-form';
import { SocialLogin } from '../../components/social-login/social-login';
import { AuthBanner } from '../../models/auth-banner';
import { SignupData } from '../../models/signup-data';

@Component({
  selector: 'app-signup-page',
  imports: [AuthLayout, AuthRedirect, SignupForm, SocialLogin],
  templateUrl: './signup-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignupPage {
  protected readonly banner: AuthBanner = {
    desktop: 'assets/cadastro/banner-desktop.png',
    tablet: 'assets/cadastro/banner-tablet.png',
    mobile: 'assets/cadastro/banner-mobile.png',
    alt: 'CodeConnect: pessoa de óculos usando um notebook diante de telas conectadas',
  };

  protected signup(_data: SignupData): void {
    // TODO: enviar os dados à API quando o backend tiver o endpoint de cadastro.
  }
}
