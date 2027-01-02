import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, catchError, debounce, of, timer } from 'rxjs';

import { Notice } from '../../../../shared/ui/atoms/notice/notice';
import { Tag } from '../../../../shared/ui/atoms/tag/tag';
import { SearchBox } from '../../../../shared/ui/molecules/search-box/search-box';
import { PostFilters, toFilters, toQueryParams } from '../../models/post-filters';
import { PostInteractions } from '../../services/post-interactions';
import { PostService } from '../../services/post-service';

const TYPING_PAUSE = 300;

/** Busca e chips de tags, comuns às três páginas. Os filtros vivem na URL do feed. */
@Component({
  selector: 'app-posts-layout',
  imports: [Notice, SearchBox, Tag],
  templateUrl: './posts-layout.html',
  styleUrl: './posts-layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.desktop-search]': 'desktopSearch()' },
})
export class PostsLayout {
  /** Nas telas que não são o feed, a busca só aparece em tablet e mobile. */
  readonly desktopSearch = input(false, { transform: booleanAttribute });

  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  protected readonly interactions = inject(PostInteractions);

  private readonly params = toSignal(this.route.queryParamMap, { requireSync: true });
  private readonly filters = computed(() => toFilters(this.params()));

  /** Texto do campo: acompanha a URL sem apagar os espaços de quem ainda está digitando. */
  protected readonly term = linkedSignal<string, string>({
    source: () => this.filters().q,
    computation: (q, previous) => (previous?.value.trim() === q ? previous.value : q),
  });

  /** A busca que veio de outra tela continua com o foco no campo. */
  protected readonly focusSearch = !!this.router.currentNavigation()?.extras.state?.['focusSearch'];

  private readonly suggestions = toSignal(
    inject(PostService)
      .tags()
      .pipe(catchError(() => of([]))),
    { initialValue: [] as string[] },
  );

  protected readonly selectedTags = computed(() => this.filters().tags);
  protected readonly suggestedTags = computed(() => {
    const selected = this.selectedTags().map((tag) => tag.toLowerCase());
    return this.suggestions().filter((tag) => !selected.includes(tag.toLowerCase()));
  });
  protected readonly filtering = computed(
    () => !!this.filters().q || this.selectedTags().length > 0,
  );

  private readonly searches = new Subject<{ term: string; immediate: boolean }>();

  constructor() {
    this.searches
      .pipe(
        debounce(({ immediate }) => timer(immediate ? 0 : TYPING_PAUSE)),
        takeUntilDestroyed(),
      )
      .subscribe(({ term, immediate }) => {
        // Uma navegação externa durante a pausa já trocou o texto do campo.
        if (term === this.term() && term.trim() !== this.filters().q) {
          this.apply({ q: term.trim() }, !immediate);
        }
      });
  }

  protected search(term: string, immediate: boolean): void {
    this.term.set(term);
    this.searches.next({ term, immediate });
  }

  protected addTag(tag: string): void {
    this.apply({ tags: [...this.selectedTags(), tag] });
  }

  protected removeTag(tag: string): void {
    this.apply({ tags: this.selectedTags().filter((other) => other !== tag) });
  }

  protected clear(): void {
    this.term.set('');
    this.apply({ q: '', tags: [] });
  }

  private apply(changes: Partial<PostFilters>, typing = false): void {
    const onFeed = this.router.url.split('?')[0] === '/feed';

    this.router.navigate(['/feed'], {
      queryParams: toQueryParams({ ...this.filters(), ...changes }),
      replaceUrl: typing && onFeed,
      state: { focusSearch: typing && !onFeed },
    });
  }
}
