import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CurrentUser, type User } from './current-user';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class App {
  protected readonly title = signal('routing-essentials');

  private router = inject(Router);
  private currentUserService = inject(CurrentUser);

  isLoggedIn = signal(false);

  constructor() {
    // Update the signal whenever currentUser$ emits
    this.currentUserService.currentUser$.subscribe((user) => {
      this.isLoggedIn.set(!!user);
    });
  }

  // Simulate login and logout
  login() {
    const user: User = { id: 1, name: 'User' };
    this.currentUserService.login(user);
  }

  logout() {
    this.currentUserService.logout();
    this.router.navigateByUrl('/');
  }
}
