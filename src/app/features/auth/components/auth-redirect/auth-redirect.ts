import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Icon, IconName } from '../../../../shared/ui/atoms/icon/icon';
import { TextLink } from '../../../../shared/ui/atoms/text-link/text-link';

@Component({
  selector: 'app-auth-redirect',
  imports: [RouterLink, Icon, TextLink],
  templateUrl: './auth-redirect.html',
  styleUrl: './auth-redirect.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthRedirect {
  readonly question = input.required<string>();
  readonly linkLabel = input.required<string>();
  readonly link = input.required<string>();
  readonly icon = input.required<IconName>();
}
