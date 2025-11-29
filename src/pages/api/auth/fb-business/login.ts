import { NextApiRequest, NextApiResponse } from 'next';
import { getFbRedirectUri } from '@/lib';

export default async function registerHandler(req: NextApiRequest, res: NextApiResponse) {
  const redirectUri = getFbRedirectUri(req);
  res.redirect(
    `https://www.facebook.com/v15.0/dialog/oauth?client_id=${process.env.FB_CLIENT_ID}&redirect_uri=${redirectUri}&state=${req.query.state}&config_id=${process.env.FB_CONFIG_ID}`
  );
}
