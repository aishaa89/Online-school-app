import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthServiceService } from '../Services/auth-service.service';

export const adminGuard: CanActivateFn = (route, state) => {
     let _Router = inject(Router);
    let _AuthService=inject(AuthServiceService);
    let role=_AuthService.getDecodedToken().role;

    if(role==="admin"){
        return true;

    }else{
    _Router.navigate(['/user']);
    return false;
  }
 
};
