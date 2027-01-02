import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';

import { ApiError, toApiError } from '../../../../shared/http/api-error';
import { PostsLayout } from '../../components/posts-layout/posts-layout';
import { PublishForm } from '../../components/publish-form/publish-form';
import { NewPost } from '../../models/new-post';
import { PostInteractions } from '../../services/post-interactions';
import { PostService } from '../../services/post-service';

@Component({
  selector: 'app-publish-page',
  imports: [PostsLayout, PublishForm],
  templateUrl: './publish-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PublishPage {
  private readonly postService = inject(PostService);
  private readonly interactions = inject(PostInteractions);
  private readonly router = inject(Router);

  protected readonly pending = signal(false);
  protected readonly error = signal<ApiError | null>(null);

  protected publish(post: NewPost): void {
    if (!this.interactions.requireLogin()) {
      return;
    }

    this.error.set(null);
    this.pending.set(true);

    this.postService
      .create(post)
      .pipe(finalize(() => this.pending.set(false)))
      .subscribe({
        next: ({ id }) => this.router.navigate(['/posts', id]),
        error: (error: unknown) => this.error.set(toApiError(error)),
      });
  }

  protected discard(): void {
    this.router.navigateByUrl('/feed');
  }
}
