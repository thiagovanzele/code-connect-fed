import { Injectable, computed, signal } from '@angular/core';

import { Session } from './session';

const STORAGE_KEY = 'codeconnect.session';

/** Única dona da sessão: guarda, restaura e encerra. */
@Injectable({ providedIn: 'root' })
export class SessionStore {
  private readonly session = signal(this.restore());

  readonly user = computed(() => this.session()?.user ?? null);

  /** Para templates e `computed`, onde `token()` não pode ser chamado: ele pode gravar no signal. */
  readonly isAuthenticated = computed(() => this.session() !== null);

  /** Com `remember`, a sessão sobrevive ao fechamento do navegador. */
  start(session: Session, remember: boolean): void {
    this.clear();
    const storage = remember ? localStorage : sessionStorage;
    storage.setItem(STORAGE_KEY, JSON.stringify(session));
    this.session.set(session);
  }

  clear(): void {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    this.session.set(null);
  }

  /** Token da sessão atual; encerra a sessão se ele já expirou. */
  token(): string | null {
    const session = this.session();
    if (session && session.expiresAt <= Date.now()) {
      this.clear();
      return null;
    }

    return session?.token ?? null;
  }

  private restore(): Session | null {
    for (const storage of [sessionStorage, localStorage]) {
      const session = this.parse(storage.getItem(STORAGE_KEY));
      if (session) {
        return session;
      }
      storage.removeItem(STORAGE_KEY);
    }

    return null;
  }

  private parse(stored: string | null): Session | null {
    try {
      const session: Session | null = JSON.parse(stored ?? 'null');
      return session?.token && session.user && session.expiresAt > Date.now() ? session : null;
    } catch {
      return null;
    }
  }
}
