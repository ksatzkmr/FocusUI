import { ResolveFn } from '@angular/router';

export const sampleResolver: ResolveFn<string> = (route, state) => {
  return "This is sample data";
};
