import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of, switchMap } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { User } from '../../../core/auth/session';
import { SessionStore } from '../../../core/auth/session-store';
import { LoginCredentials } from '../models/login-credentials';
import { LoginResponse } from '../models/login-response';
import { SignupData } from '../models/signup-data';

const AUTH_URL = `${environment.apiUrl}/api/auth`;

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly sessionStore = inject(SessionStore);

  login(credentials: LoginCredentials): Observable<void> {
    return this.http.post<LoginResponse>(`${AUTH_URL}/login`, credentials).pipe(
      map(({ token, expiresIn, user }) => {
        const expiresAt = Date.now() + expiresIn * 1000;
        this.sessionStore.start({ token, expiresAt, user }, credentials.rememberMe);
      }),
    );
  }

  /** Cria a conta e já entra nela. Emite `false` se a conta foi criada, mas o login falhou. */
  signup({ name, email, password, rememberMe }: SignupData): Observable<boolean> {
    return this.http.post<User>(`${AUTH_URL}/signup`, { name, email, password }).pipe(
      switchMap(() =>
        this.login({ email, password, rememberMe }).pipe(
          map(() => true),
          catchError(() => of(false)),
        ),
      ),
    );
  }
}
