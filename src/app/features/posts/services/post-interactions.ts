import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { EMPTY, Observable, catchError, defer, finalize, map, switchMap } from 'rxjs';

import { SessionStore } from '../../../core/auth/session-store';
import { toApiError } from '../../../shared/http/api-error';
import { Post } from '../models/post';
import { PostService } from './post-service';

const NOTICE_DURATION = 3000;

/**
 * Curtir e compartilhar, no feed e nos detalhes. Cada ação emite só os campos do post que mudaram,
 * para que respostas concorrentes não se sobrescrevam.
 */
@Injectable({ providedIn: 'root' })
export class PostInteractions {
  private readonly postService = inject(PostService);
  private readonly sessionStore = inject(SessionStore);
  private readonly router = inject(Router);

  private readonly pendingLikes = new Set<number>();
  private readonly pendingShares = new Set<number>();
  private noticeTimer?: ReturnType<typeof setTimeout>;

  private readonly message = signal('');
  readonly notice = this.message.asReadonly();

  /** Sem sessão válida, leva ao login (com volta para cá) e devolve `false`. */
  requireLogin(): boolean {
    if (this.sessionStore.token()) {
      return true;
    }

    this.router.navigate(['/login'], { queryParams: { returnUrl: this.router.url } });
    return false;
  }

  toggleLike(post: Post): Observable<Partial<Post>> {
    if (!this.requireLogin() || this.pendingLikes.has(post.id)) {
      return EMPTY;
    }

    this.pendingLikes.add(post.id);
    const request = post.likedByMe
      ? this.postService.unlike(post.id)
      : this.postService.like(post.id);

    return request.pipe(
      catchError((error: unknown) => this.fail(toApiError(error).message)),
      finalize(() => this.pendingLikes.delete(post.id)),
    );
  }

  /** Só conta depois que o link foi de fato compartilhado ou copiado. */
  share(post: Post): Observable<Partial<Post>> {
    if (this.pendingShares.has(post.id)) {
      return EMPTY;
    }

    this.pendingShares.add(post.id);

    return defer(() => this.sendLink(post)).pipe(
      switchMap(() => this.postService.registerShare(post.id)),
      map(() => ({ shareCount: post.shareCount + 1 })),
      catchError((error: unknown) =>
        error instanceof DOMException && error.name === 'AbortError'
          ? EMPTY
          : this.fail('Não foi possível compartilhar.'),
      ),
      finalize(() => this.pendingShares.delete(post.id)),
    );
  }

  /** Precisa ser chamado direto do clique, ou o navegador recusa o compartilhamento. */
  private async sendLink({ id, title }: Post): Promise<void> {
    const url = `${location.origin}/posts/${id}`;

    if (typeof navigator.share === 'function') {
      await navigator.share({ title, url });
    } else {
      await navigator.clipboard.writeText(url);
      this.notify('Link copiado');
    }
  }

  private fail(message: string): Observable<never> {
    this.notify(message);
    return EMPTY;
  }

  private notify(message: string): void {
    clearTimeout(this.noticeTimer);
    this.message.set(message);
    this.noticeTimer = setTimeout(() => this.message.set(''), NOTICE_DURATION);
  }
}
