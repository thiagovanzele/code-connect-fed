import { HttpErrorResponse } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { EMPTY, Observable, catchError, forkJoin, switchMap } from 'rxjs';

import { SessionStore } from '../../../../core/auth/session-store';
import { toApiError } from '../../../../shared/http/api-error';
import { Alert } from '../../../../shared/ui/atoms/alert/alert';
import { Button } from '../../../../shared/ui/atoms/button/button';
import { TextLink } from '../../../../shared/ui/atoms/text-link/text-link';
import { CodeBlock } from '../../components/code-block/code-block';
import { CommentSection } from '../../components/comment-section/comment-section';
import { PostCard } from '../../components/post-card/post-card';
import { PostsLayout } from '../../components/posts-layout/posts-layout';
import { Comment, CommentSubmission } from '../../models/comment';
import { Post, PostDetails } from '../../models/post';
import { PostInteractions } from '../../services/post-interactions';
import { PostService } from '../../services/post-service';

@Component({
  selector: 'app-post-details-page',
  imports: [Alert, Button, CodeBlock, CommentSection, PostCard, PostsLayout, RouterLink, TextLink],
  templateUrl: './post-details-page.html',
  styleUrl: './post-details-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PostDetailsPage {
  /** Parâmetro da rota. */
  readonly id = input.required<string>();

  private readonly postService = inject(PostService);
  private readonly interactions = inject(PostInteractions);
  protected readonly sessionStore = inject(SessionStore);
  protected readonly router = inject(Router);

  private readonly attempt = signal(0);
  private readonly request = computed(() => ({
    id: this.id(),
    userId: this.sessionStore.user()?.id ?? null,
    attempt: this.attempt(),
  }));

  protected readonly post = signal<PostDetails | null>(null);
  protected readonly comments = signal<Comment[]>([]);
  protected readonly failure = signal<'not-found' | 'error' | null>(null);
  protected readonly commentError = signal<string | null>(null);

  private readonly commentSection = viewChild(CommentSection);

  constructor() {
    toObservable(this.request)
      .pipe(
        switchMap(({ id }) => {
          this.post.set(null);
          this.failure.set(null);

          return forkJoin([this.postService.get(id), this.postService.comments(id)]).pipe(
            catchError((error: unknown) => {
              // 400 é um id que nem número é.
              const missing =
                error instanceof HttpErrorResponse && [400, 404].includes(error.status);
              this.failure.set(missing ? 'not-found' : 'error');
              return EMPTY;
            }),
          );
        }),
        takeUntilDestroyed(),
      )
      .subscribe(([post, comments]) => {
        this.comments.set(comments);
        this.post.set(post);
      });
  }

  protected retry(): void {
    this.attempt.update((attempt) => attempt + 1);
  }

  protected like(post: Post): void {
    this.apply(this.interactions.toggleLike(post));
  }

  protected share(post: Post): void {
    this.apply(this.interactions.share(post));
  }

  protected focusComments(): void {
    this.commentSection()?.focus();
  }

  protected comment(postId: number, { content, parentId, done }: CommentSubmission): void {
    this.commentError.set(null);
    if (!this.interactions.requireLogin()) {
      done(false);
      return;
    }

    this.postService.addComment(postId, { content, parentId }).subscribe({
      next: (comment) => {
        this.comments.update((comments) =>
          parentId
            ? comments.map((root) =>
                root.id === parentId ? { ...root, replies: [...root.replies, comment] } : root,
              )
            : [...comments, comment],
        );
        this.post.update((post) => post && { ...post, commentCount: post.commentCount + 1 });
        done(true);
      },
      error: (error: unknown) => {
        this.commentError.set(toApiError(error).message);
        done(false);
      },
    });
  }

  private apply(action: Observable<Partial<Post>>): void {
    action.subscribe((changes) => this.post.update((post) => post && { ...post, ...changes }));
  }
}
