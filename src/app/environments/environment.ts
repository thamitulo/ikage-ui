export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api/',
  /** The web app's address, for links people share (referral links). */
  appUrl: 'http://localhost:4200',
  auth0: {
    domain: 'dev-5vp2r4v7ipexzaw3.us.auth0.com',
    clientId: 'kHhnITUZ6Wt4nyG1ipf6sPNSHZ2q8JGT',
    audience: 'https://dev-5vp2r4v7ipexzaw3.us.auth0.com/api/v2/',
    redirectUri: window.location.origin
  }
};
