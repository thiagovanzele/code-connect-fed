import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Tag } from '../../../../shared/ui/atoms/tag/tag';
import { Thumbnail } from '../../../../shared/ui/atoms/thumbnail/thumbnail';
import { IconCounter } from '../../../../shared/ui/molecules/icon-counter/icon-counter';
import { UserBadge } from '../../../../shared/ui/molecules/user-badge/user-badge';
import { Post } from '../../models/post';

@Component({
  selector: 'app-post-card',
  imports: [IconCounter, NgTemplateOutlet, RouterLink, Tag, Thumbnail, UserBadge],
  templateUrl: './post-card.html',
  styleUrl: './post-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'variant()' },
})
export class PostCard {
  readonly post = input.required<Post>();
  readonly variant = input<'feed' | 'details'>('feed');
  readonly liked = output<void>();
  readonly shared = output<void>();
  readonly commented = output<void>();
}
