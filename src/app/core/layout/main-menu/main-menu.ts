import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { Icon } from '../../../shared/ui/atoms/icon/icon';

/** Lateral no desktop e fixo no rodapé nas outras larguras. */
@Component({
  selector: 'app-main-menu',
  imports: [Icon, RouterLink, RouterLinkActive],
  templateUrl: './main-menu.html',
  styleUrl: './main-menu.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainMenu {
  readonly authenticated = input.required<boolean>();
  readonly loggedOut = output<void>();
}
