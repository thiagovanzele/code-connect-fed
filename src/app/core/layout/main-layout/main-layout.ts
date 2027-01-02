import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

import { Button } from '../../../shared/ui/atoms/button/button';
import { SessionStore } from '../../auth/session-store';
import { MainMenu } from '../main-menu/main-menu';

@Component({
  selector: 'app-main-layout',
  imports: [Button, MainMenu, RouterLink, RouterOutlet],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainLayout {
  protected readonly sessionStore = inject(SessionStore);
  private readonly router = inject(Router);

  protected logout(): void {
    this.sessionStore.clear();
    this.router.navigateByUrl('/feed');
  }
}
