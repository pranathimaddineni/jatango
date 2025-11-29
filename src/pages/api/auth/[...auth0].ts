// import { handleAuth, handleLogin, handleLogout, handleCallback } from '@auth0/nextjs-auth0';
// import { NextApiRequest, NextApiResponse } from 'next';
// import { getAuthUrls } from '@/lib';

// export default handleAuth({
//   async login(req: NextApiRequest, res: NextApiResponse) {
//     try {
//       const { returnTo } = getAuthUrls(req);
//       res.writeHead(302, {
//         Location: `/login?returnTo=${encodeURIComponent(returnTo)}`,
//       });
//       res.end();
//     } catch (error: any) {
//       res.status(error.status || 400).end(error.message);
//     }
//   },
//   async callback(req: NextApiRequest, res: NextApiResponse) {
//     try {
//       const { redirectUri } = getAuthUrls(req);
//       await handleCallback(req, res, { redirectUri });
//     } catch (error: any) {
//       res.status(error.status || 500).end(error.message);
//     }
//   },
//   async logout(req: NextApiRequest, res: NextApiResponse) {
//     const { returnTo } = getAuthUrls(req);
//     await handleLogout(req, res, {
//       returnTo: returnTo,
//     });
//   },
// });


import { handleAuth, handleCallback, handleLogin, handleLogout } from '@auth0/nextjs-auth0';
import { NextApiRequest, NextApiResponse } from 'next';
import { getAuthUrls } from '@/lib';

export default handleAuth({
  async callback(req: NextApiRequest, res: NextApiResponse) {
    try {
      const { redirectUri } = getAuthUrls(req);
      await handleCallback(req, res, { redirectUri: redirectUri });
    } catch (error: any) {
      res.status(error.status || 500).end(error.message);
    }
  },
  async login(req: NextApiRequest, res: NextApiResponse) {
    try {
      const { redirectUri, returnTo } = getAuthUrls(req);

      await handleLogin(req, res, {
        authorizationParams: {
          redirect_uri: redirectUri
        },
        returnTo: returnTo
      });
    } catch (error: any) {
      res.status(error.status || 400).end(error.message);
    }
  },
  async logout(req: NextApiRequest, res: NextApiResponse) {
    const { returnTo } = getAuthUrls(req);
    await handleLogout(req, res, {
      returnTo: returnTo
    });
  }
});
