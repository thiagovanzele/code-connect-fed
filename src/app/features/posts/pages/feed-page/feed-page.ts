import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { EMPTY, Observable, catchError, switchMap } from 'rxjs';

import { SessionStore } from '../../../../core/auth/session-store';
import { Alert } from '../../../../shared/ui/atoms/alert/alert';
import { Button } from '../../../../shared/ui/atoms/button/button';
import { TabOption, Tabs } from '../../../../shared/ui/molecules/tabs/tabs';
import { PostCard } from '../../components/post-card/post-card';
import { PostsLayout } from '../../components/posts-layout/posts-layout';
import { Post } from '../../models/post';
import { toFilters } from '../../models/post-filters';
import { PostInteractions } from '../../services/post-interactions';
import { PostService } from '../../services/post-service';

@Component({
  selector: 'app-feed-page',
  imports: [Alert, Button, PostCard, PostsLayout, Tabs],
  templateUrl: './feed-page.html',
  styleUrl: './feed-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeedPage {
  private readonly postService = inject(PostService);
  private readonly interactions = inject(PostInteractions);
  private readonly sessionStore = inject(SessionStore);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  private readonly params = toSignal(this.route.queryParamMap, { requireSync: true });
  private readonly filters = computed(() => toFilters(this.params()));

  /** Entrar ou sair recarrega o feed, por causa de `likedByMe`. */
  private readonly query = computed(() => ({
    filters: this.filters(),
    userId: this.sessionStore.user()?.id ?? null,
  }));
  private readonly page = linkedSignal({ source: this.query, computation: () => 0 });
  private readonly attempt = signal(0);
  private readonly request = computed(() => ({
    ...this.query(),
    page: this.page(),
    attempt: this.attempt(),
  }));

  protected readonly posts = signal<Post[]>([]);
  protected readonly loading = signal(true);
  protected readonly failed = signal(false);
  protected readonly hasNext = signal(false);

  private readonly defaultSort = computed(() => (this.filters().q ? 'RELEVANT' : 'RECENT'));
  protected readonly sort = computed(() => this.filters().sort ?? this.defaultSort());
  protected readonly tabs = computed<TabOption[]>(() => [
    ...(this.filters().q ? [{ value: 'RELEVANT', label: 'Relevantes' }] : []),
    { value: 'RECENT', label: 'Recentes' },
    { value: 'POPULAR', label: 'Populares' },
  ]);

  constructor() {
    // `switchMap` cancela a resposta atrasada de um filtro que já mudou.
    toObservable(this.request)
      .pipe(
        switchMap(({ filters, page }) => {
          this.loading.set(true);
          this.failed.set(false);
          if (page === 0) {
            this.posts.set([]);
            this.hasNext.set(false);
          }

          return this.postService.list(filters, page).pipe(
            catchError(() => {
              this.loading.set(false);
              this.failed.set(true);
              return EMPTY;
            }),
          );
        }),
        takeUntilDestroyed(),
      )
      .subscribe(({ items, page, hasNext }) => {
        this.posts.update((posts) => {
          if (page === 0) {
            return items;
          }
          const ids = new Set(posts.map((post) => post.id));
          return [...posts, ...items.filter((post) => !ids.has(post.id))];
        });
        this.hasNext.set(hasNext);
        this.loading.set(false);
      });
  }

  protected selectSort(sort: string): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { sort: sort === this.defaultSort() ? null : sort },
      queryParamsHandling: 'merge',
    });
  }

  protected loadMore(): void {
    this.page.update((page) => page + 1);
  }

  protected retry(): void {
    this.attempt.update((attempt) => attempt + 1);
  }

  protected like(post: Post): void {
    this.apply(post.id, this.interactions.toggleLike(post));
  }

  protected share(post: Post): void {
    this.apply(post.id, this.interactions.share(post));
  }

  protected open(post: Post): void {
    this.router.navigate(['/posts', post.id]);
  }

  private apply(id: number, action: Observable<Partial<Post>>): void {
    action.subscribe((changes) =>
      this.posts.update((posts) =>
        posts.map((post) => (post.id === id ? { ...post, ...changes } : post)),
      ),
    );
  }
}
