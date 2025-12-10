import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface User {
  id: number;
  name: string;
}

@Injectable({
  providedIn: 'root',
})
export class CurrentUser {
  // starts as null (not logged in)
  currentUser$ = new BehaviorSubject<User | null>(null);

  // Methods to log a user in and out
  login(user: User) {
    this.currentUser$.next(user);
  }
  logout() {
    this.currentUser$.next(null);
  }
}
