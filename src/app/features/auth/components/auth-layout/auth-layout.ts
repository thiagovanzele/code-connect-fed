import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { AuthBanner } from '../../models/auth-banner';

@Component({
  selector: 'app-auth-layout',
  templateUrl: './auth-layout.html',
  styleUrl: './auth-layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthLayout {
  readonly title = input.required<string>();
  readonly subtitle = input.required<string>();
  readonly banner = input.required<AuthBanner>();
}
