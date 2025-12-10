import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  router = inject(Router);
  goToProductsPage(): void {
    this.router.navigate(['/products']); // this is better than navigateByUrl for relative paths, because you can pass multiple segments in the array to be concatenated to build the final URL
  }
}
