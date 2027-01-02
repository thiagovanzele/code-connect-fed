import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';

import { ApiError, toApiError } from '../../../../shared/http/api-error';
import { AuthLayout } from '../../components/auth-layout/auth-layout';
import { AuthRedirect } from '../../components/auth-redirect/auth-redirect';
import { SignupForm } from '../../components/signup-form/signup-form';
import { SocialLogin } from '../../components/social-login/social-login';
import { AuthBanner } from '../../models/auth-banner';
import { SignupData } from '../../models/signup-data';
import { AuthService } from '../../services/auth-service';
import { toReturnPath } from '../../services/return-url';

@Component({
  selector: 'app-signup-page',
  imports: [AuthLayout, AuthRedirect, SignupForm, SocialLogin],
  templateUrl: './signup-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignupPage {
  /** Query param com a tela que pediu o login. */
  readonly returnUrl = input<string>();

  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly pending = signal(false);
  protected readonly error = signal<ApiError | null>(null);

  protected readonly banner: AuthBanner = {
    desktop: 'assets/cadastro/banner-desktop.png',
    tablet: 'assets/cadastro/banner-tablet.png',
    mobile: 'assets/cadastro/banner-mobile.png',
    alt: 'CodeConnect: pessoa de óculos usando um notebook diante de telas conectadas',
  };

  protected signup(data: SignupData): void {
    this.error.set(null);
    this.pending.set(true);

    this.authService
      .signup(data)
      .pipe(finalize(() => this.pending.set(false)))
      .subscribe({
        next: (loggedIn) => {
          if (loggedIn) {
            this.router.navigateByUrl(toReturnPath(this.returnUrl()));
          } else {
            this.router.navigate(['/login'], { queryParamsHandling: 'preserve' });
          }
        },
        error: (error: unknown) => this.error.set(toApiError(error)),
      });
  }
}
