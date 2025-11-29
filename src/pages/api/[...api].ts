import { createProxyMiddleware } from 'http-proxy-middleware';
import express from 'express';
import { getAccessToken, getSession } from '@auth0/nextjs-auth0';

const app = express();

app.use('*', async (req, _, next) => {
  let accessToken: string | null = null;

  try {
    const session = getSession(req, _);
    if (session) {
      const result = await getAccessToken(req, _);
      accessToken = result.accessToken ?? null;
    }
  } catch (e) {
    return _.status(401).send(
      JSON.stringify({
        errors: [e]
      })
    );
  }

  return createProxyMiddleware({
    target: process.env.API_URL,
    changeOrigin: true,
    proxyTimeout: 30 * 1000,
    secure: false,
    logLevel: 'silent',
    headers: {
      Connection: 'keep-alive'
    },
    pathRewrite: {
      '^/api': ''
    },
    onError: (err, _, res) => {
      console.error(err);
      res.writeHead(500, {
        'Content-Type': 'text/plain'
      });
      res.end(JSON.stringify(err));
    },
    onProxyReq: async (proxyReq, _) => {
      if (accessToken) {
        proxyReq.setHeader('Authorization', `Bearer ${accessToken}`);
      } else {
        proxyReq.setHeader('X-Api-Key', process.env.GUEST_API_KEY!);
      }
    }
  })(req, _, next);
});

export default app;

export const config = {
  api: {
    externalResolver: true,
    bodyParser: false
  }
};
