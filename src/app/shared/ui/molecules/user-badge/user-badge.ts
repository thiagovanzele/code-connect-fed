import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { Avatar } from '../../atoms/avatar/avatar';

@Component({
  selector: 'app-user-badge',
  imports: [Avatar],
  template: `<app-avatar [name]="name()" /> <span>&#64;{{ username() }}</span>`,
  styleUrl: './user-badge.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserBadge {
  readonly name = input.required<string>();
  readonly username = input.required<string>();
}
