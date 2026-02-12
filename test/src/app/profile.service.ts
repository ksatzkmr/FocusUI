import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  constructor() {
    console.log('Profile Service Initialize');
  }

  isLoggedIn: boolean = true;

  loggedIn(): boolean {
    this.isLoggedIn = true;
    console.log(this.isLoggedIn);
    return this.isLoggedIn;
  }

  loggedInStatus(): boolean {
    console.log(this.isLoggedIn);
    return this.isLoggedIn;
  }

}
