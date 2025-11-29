import { handleLogin } from '@auth0/nextjs-auth0';
import { NextApiRequest, NextApiResponse } from 'next';
import { getAuthUrls } from '@/lib';

export default async function registerHandler(req: NextApiRequest, res: NextApiResponse) {
  const { redirectUri, returnTo } = getAuthUrls(req);

  return handleLogin(req, res, {
    authorizationParams: {
      prompt: 'login',
      login_hint: req.query.email as string,
      redirect_uri: redirectUri
    },
    returnTo
  });
}
