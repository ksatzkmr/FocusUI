import { CanActivateFn } from '@angular/router';
import { ProfileService } from './profile.service';
import { inject } from '@angular/core';
 
export const authGuard: CanActivateFn = (route, state) => {

  const profileService = inject(ProfileService);

  if (profileService.loggedInStatus()) {
    return true;
  } else {
    return false;
  }

};


//// Functional guard that uses the class above
//export const authGuard1: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) =>
//  inject(AuthGuardService).canActivate(route, state);


//@Injectable({ providedIn: 'root' }) // ✅ singleton in root injector
//export class AuthGuardService {
//  constructor(private profileService: ProfileService) { }

//  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree {
//    if (this.profileService.loggedInStatus()) {
//        return true;
//      } else {
//        return false;
//      }
//  }
//}

