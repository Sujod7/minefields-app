import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { map, Observable } from 'rxjs';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = (): Observable<boolean> => {
  const authService = inject(AuthService);
  return authService.user$.pipe(
    map(user => !!user) // يرجع true إذا المستخدم مسجل دخول
  );
};
