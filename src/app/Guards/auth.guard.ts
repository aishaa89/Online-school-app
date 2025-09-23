import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn,Router, RouterStateSnapshot } from '@angular/router';
import { AuthServiceService } from '../Services/auth-service.service';

export const authGuard: CanActivateFn = (route, state) => {
   let _Router = inject(Router);
  let _AuthService=inject(AuthServiceService);


    if (_AuthService.isAuthenticated()) {
      return true;
    } else {
      _Router.navigate(['auth/login']);
      return false;
    }
};
