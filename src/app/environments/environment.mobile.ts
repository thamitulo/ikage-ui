// Mobile apps (Capacitor, `npm run build:mobile` = `ng build --configuration production,mobile`). The WebView's
// origin is https://localhost (Android) or capacitor://localhost (iOS), so the API is called cross-origin
// at iKage prod's CloudFront address (bluetank-infra `terraform output ikage_url`); the backend allows
// those origins (ikage application.yml, auth0.cors). Switch to https://ikage.app/api/ once that domain
// is on the distribution. Keep the Auth0 values in step with environment.ts.
export const environment = {
  production: true,
  apiUrl: 'https://d8rqts3uwy4l8.cloudfront.net/api/',
  /** Links people share (referral links) open the web app, not the WebView's localhost. */
  appUrl: 'https://d8rqts3uwy4l8.cloudfront.net',
  auth0: {
    domain: 'dev-5vp2r4v7ipexzaw3.us.auth0.com',
    clientId: 'kHhnITUZ6Wt4nyG1ipf6sPNSHZ2q8JGT',
    audience: 'https://dev-5vp2r4v7ipexzaw3.us.auth0.com/api/v2/',
    redirectUri: window.location.origin
  }
};
