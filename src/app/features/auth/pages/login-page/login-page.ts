import { ChangeDetectionStrategy, Component } from '@angular/core';

import { AuthLayout } from '../../components/auth-layout/auth-layout';
import { AuthRedirect } from '../../components/auth-redirect/auth-redirect';
import { LoginForm } from '../../components/login-form/login-form';
import { SocialLogin } from '../../components/social-login/social-login';
import { AuthBanner } from '../../models/auth-banner';
import { LoginCredentials } from '../../models/login-credentials';

@Component({
  selector: 'app-login-page',
  imports: [AuthLayout, AuthRedirect, LoginForm, SocialLogin],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPage {
  protected readonly banner: AuthBanner = {
    desktop: 'assets/login/banner-desktop.png',
    tablet: 'assets/login/banner-tablet.png',
    mobile: 'assets/login/banner-mobile.png',
    alt: 'CodeConnect: pessoa programando diante de telas conectadas',
  };

  protected login(_credentials: LoginCredentials): void {
    // TODO: enviar as credenciais à API quando o backend tiver o endpoint de autenticação.
  }
}
