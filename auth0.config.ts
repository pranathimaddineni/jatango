import auth0 from 'auth0-js';

export const auth = new auth0.WebAuth({
  domain: process.env.NEXT_PUBLIC_AUTH0_DOMAIN ?? '',
  clientID: process.env.NEXT_PUBLIC_AUTH0_CLIENT_ID ?? '',
  scope: process.env.NEXT_PUBLIC_AUTH0_SCOPE ?? '',
  responseType: 'code',
  audience: process.env.NEXT_PUBLIC_AUTH0_AUDIENCE ?? '',
  redirectUri: 'https://dev.jatango.com/account'
});