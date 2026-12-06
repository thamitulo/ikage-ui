import { AuthConfig } from '@auth0/auth0-angular';
import { environment } from './environments/environment';

/** The Auth0 tenant, application and API the app signs in with. */
export interface Auth0Settings {
  domain: string;
  clientId: string;
  audience: string;
}

/**
 * Staging and prod deploy the same build, so the Auth0 tenant can't be built in: each environment's deploy
 * writes /auth-config.json ({domain, clientId, audience}, from its GitHub environment variables), and
 * main.ts loads it before the app starts. Without one (local development, the phone apps, or an environment
 * that hasn't set it) the values in environment*.ts are used.
 */
let settings: Auth0Settings = { ...environment.auth0 };

export async function loadAuth0Settings(): Promise<void> {
  try {
    const response = await fetch('/auth-config.json', { cache: 'no-store' });
    if (!response.ok) return;
    const loaded = await response.json(); // a missing file may come back as index.html: not JSON, ignored
    if (typeof loaded?.domain === 'string' && typeof loaded?.clientId === 'string' && typeof loaded?.audience === 'string'
        && loaded.domain && loaded.clientId && loaded.audience) {
      settings = { domain: loaded.domain, clientId: loaded.clientId, audience: loaded.audience };
    }
  } catch {
    // no runtime settings: keep the built-in ones
  }
}

export function auth0Settings(): Auth0Settings {
  return settings;
}

/** The auth0-angular configuration, from whichever settings were loaded. */
export function auth0Config(): AuthConfig {
  return {
    domain: settings.domain,
    clientId: settings.clientId,
    authorizationParams: {
      // window.location.origin: http://localhost:4200 on the web in development, the CloudFront address when
      // deployed, http(s)://localhost on Android and capacitor://localhost on iOS (Capacitor WebView).
      redirect_uri: window.location.origin,
      audience: settings.audience,
    },
    // Refresh tokens + localStorage so the phone apps stay signed in.
    useRefreshTokens: true,
    cacheLocation: 'localstorage',
    httpInterceptor: {
      allowedList: [
        { uri: `${environment.apiUrl}/*`, tokenOptions: { authorizationParams: { audience: settings.audience } } }
      ]
    }
  };
}
