import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';

import { ApiError, toApiError } from '../../../../shared/http/api-error';
import { AuthLayout } from '../../components/auth-layout/auth-layout';
import { AuthRedirect } from '../../components/auth-redirect/auth-redirect';
import { LoginForm } from '../../components/login-form/login-form';
import { SocialLogin } from '../../components/social-login/social-login';
import { AuthBanner } from '../../models/auth-banner';
import { LoginCredentials } from '../../models/login-credentials';
import { AuthService } from '../../services/auth-service';
import { toReturnPath } from '../../services/return-url';

@Component({
  selector: 'app-login-page',
  imports: [AuthLayout, AuthRedirect, LoginForm, SocialLogin],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPage {
  /** Query param com a tela que pediu o login. */
  readonly returnUrl = input<string>();

  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly pending = signal(false);
  protected readonly error = signal<ApiError | null>(null);

  protected readonly banner: AuthBanner = {
    desktop: 'assets/login/banner-desktop.png',
    tablet: 'assets/login/banner-tablet.png',
    mobile: 'assets/login/banner-mobile.png',
    alt: 'CodeConnect: pessoa programando diante de telas conectadas',
  };

  protected login(credentials: LoginCredentials): void {
    this.error.set(null);
    this.pending.set(true);

    this.authService
      .login(credentials)
      .pipe(finalize(() => this.pending.set(false)))
      .subscribe({
        next: () => this.router.navigateByUrl(toReturnPath(this.returnUrl())),
        error: (error: unknown) => this.error.set(toApiError(error)),
      });
  }
}
