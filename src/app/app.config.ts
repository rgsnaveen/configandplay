import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideStore } from '@ngrx/store';
import { reducers, metaReducers } from './reducers';
import { provideStoreDevtools } from '@ngrx/store-devtools';

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes), provideAnimationsAsync(), provideStore(reducers, { metaReducers }),  provideStoreDevtools({
      maxAge: 25, // number of actions to keep in history
      logOnly: false, // restrict extension in production
      autoPause: true, // stops recording when devtools not open
      trace: false,    // set true for stack trace in devtools
    }),]
};
