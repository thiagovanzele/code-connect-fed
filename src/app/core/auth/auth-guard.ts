import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { SessionStore } from './session-store';

/** Só para quem está autenticado. */
export const authGuard: CanActivateFn = () =>
  inject(SessionStore).token() ? true : inject(Router).parseUrl('/login');

/** Só para quem ainda não entrou. */
export const guestGuard: CanActivateFn = () =>
  inject(SessionStore).token() ? inject(Router).parseUrl('/home') : true;
