import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { SessionStore } from '../../../../core/auth/session-store';
import { Button } from '../../../../shared/ui/atoms/button/button';

@Component({
  selector: 'app-home-page',
  imports: [Button],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  private readonly sessionStore = inject(SessionStore);
  private readonly router = inject(Router);

  protected readonly user = this.sessionStore.user;

  protected logout(): void {
    this.sessionStore.clear();
    this.router.navigateByUrl('/login');
  }
}
