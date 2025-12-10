import { ResolveFn } from '@angular/router';
import { of } from 'rxjs';

export const pageResolver: ResolveFn<Object> = (route, state) => {
  const pageId = route.paramMap.get('pageId');

  return of({
    pageId,
    name: 'Foo',
  });
};
// Think of a resolver as the equivalent of react router's useLoaderData. It runs before the component renders
