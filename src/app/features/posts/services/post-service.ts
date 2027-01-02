import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { Comment, NewComment } from '../models/comment';
import { NewPost } from '../models/new-post';
import { Like, PostDetails, PostPage } from '../models/post';
import { PostFilters } from '../models/post-filters';

const API_URL = `${environment.apiUrl}/api`;
const PAGE_SIZE = 12;

@Injectable({ providedIn: 'root' })
export class PostService {
  private readonly http = inject(HttpClient);

  list({ q, tags, sort }: PostFilters, page: number): Observable<PostPage> {
    let params = new HttpParams({ fromObject: { page, size: PAGE_SIZE } });
    if (q) {
      params = params.set('q', q);
    }
    if (sort) {
      params = params.set('sort', sort);
    }
    for (const tag of tags) {
      params = params.append('tag', tag);
    }

    return this.http.get<PostPage>(`${API_URL}/posts`, { params });
  }

  get(id: string | number): Observable<PostDetails> {
    return this.http.get<PostDetails>(this.postUrl(id));
  }

  create(post: NewPost): Observable<PostDetails> {
    return this.http.post<PostDetails>(`${API_URL}/posts`, post);
  }

  like(id: number): Observable<Like> {
    return this.http.put<Like>(`${this.postUrl(id)}/like`, null);
  }

  unlike(id: number): Observable<Like> {
    return this.http.delete<Like>(`${this.postUrl(id)}/like`);
  }

  registerShare(id: number): Observable<void> {
    return this.http.post<void>(`${this.postUrl(id)}/shares`, null);
  }

  comments(id: string | number): Observable<Comment[]> {
    return this.http.get<Comment[]>(`${this.postUrl(id)}/comments`);
  }

  addComment(id: number, comment: NewComment): Observable<Comment> {
    return this.http.post<Comment>(`${this.postUrl(id)}/comments`, comment);
  }

  tags(): Observable<string[]> {
    return this.http.get<string[]>(`${API_URL}/tags`);
  }

  private postUrl(id: string | number): string {
    return `${API_URL}/posts/${encodeURIComponent(id)}`;
  }
}
