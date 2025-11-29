import { handleLogin } from '@auth0/nextjs-auth0';
import { NextApiRequest, NextApiResponse } from 'next';
import { getAuthUrls } from '@/lib';

export default async function registerHandler(req: NextApiRequest, res: NextApiResponse) {
  const { redirectUri, returnTo } = getAuthUrls(req);

  return handleLogin(req, res, {
    authorizationParams: {
      login_hint: req.query.email as string,
      screen_hint: 'signup',
      redirect_uri: redirectUri
    },
    returnTo
  });
}
