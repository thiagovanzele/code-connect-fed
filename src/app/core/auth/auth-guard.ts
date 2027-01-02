import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { SessionStore } from './session-store';

/** Só para quem está autenticado. */
export const authGuard: CanActivateFn = (_route, { url }) =>
  inject(SessionStore).token()
    ? true
    : inject(Router).createUrlTree(['/login'], { queryParams: { returnUrl: url } });

/** Só para quem ainda não entrou. */
export const guestGuard: CanActivateFn = () =>
  inject(SessionStore).token() ? inject(Router).parseUrl('/feed') : true;
