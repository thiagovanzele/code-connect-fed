import { ParamMap, Params } from '@angular/router';

const SORTS = ['RECENT', 'POPULAR', 'RELEVANT'] as const;

export type PostSort = (typeof SORTS)[number];

export interface PostFilters {
  q: string;
  tags: string[];
  /** `null` é a ordem padrão: relevância quando há termo, senão os mais recentes. */
  sort: PostSort | null;
}

/** Lê os filtros da URL, a única fonte deles. */
export function toFilters(params: ParamMap): PostFilters {
  const q = params.get('q')?.trim() ?? '';
  const sort = SORTS.find((value) => value === params.get('sort')) ?? null;

  return { q, tags: params.getAll('tag'), sort: sort === 'RELEVANT' && !q ? null : sort };
}

export function toQueryParams({ q, tags, sort }: PostFilters): Params {
  return { q: q || null, tag: tags, sort: sort === 'RELEVANT' && !q ? null : sort };
}
