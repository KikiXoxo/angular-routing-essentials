import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page',
  standalone: true,
  imports: [],
  templateUrl: './page.html',
  styleUrl: './page.css',
})
export class Page {
  pageId = input.required<string>();
  // An alternate method to using withComponentInputBinding with signals for fetching route params, is using ActivatedRoute with snapshot or observables. However this is an older approach, and using withComponentInputBinding is the recommended way in standalone components.

  limit = input.required<string>();
  // Unlike route params, query params do not need to be defined inside the routes file. Angular always exposes them automatically using withComponentInputBinding, as long as the input name matches a query param name in the url.

  page = input.required<{ pageId: string; name: string }>();
}
