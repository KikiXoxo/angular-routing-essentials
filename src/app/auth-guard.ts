import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { CurrentUser } from './current-user';

export const authGuard: CanActivateFn = () => {
  const CurrentUserService = inject(CurrentUser);
  const router = inject(Router);

  return CurrentUserService.currentUser$.pipe(
    filter((CurrentUser) => CurrentUser !== undefined), // wait until a value is emitted
    map((CurrentUser) => {
      if (!CurrentUser) {
        router.navigateByUrl('/');
        return false;
      }
      return true;
    })
  );
};
