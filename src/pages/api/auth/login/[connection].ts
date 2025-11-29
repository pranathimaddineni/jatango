import { handleLogin } from '@auth0/nextjs-auth0';
import { NextApiRequest, NextApiResponse } from 'next';
import { getAuthUrls } from '@/lib';

export default async function registerHandler(req: NextApiRequest, res: NextApiResponse) {
  const { redirectUri, returnTo } = getAuthUrls(req);

  return handleLogin(req, res, {
    authorizationParams: {
      connection: req.query.connection,
      redirect_uri: redirectUri
    },
    returnTo
  });
}
