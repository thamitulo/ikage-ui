import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { loadAuth0Settings } from './app/auth-config';

// This environment's Auth0 tenant first (auth-config.ts), then the app.
loadAuth0Settings()
  .then(() => platformBrowserDynamic().bootstrapModule(AppModule))
  .catch(err => console.error(err));
