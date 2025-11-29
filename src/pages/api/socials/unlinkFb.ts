import { NextApiRequest, NextApiResponse } from 'next';
import { serialize } from 'cookie';
import { cookies } from 'next/headers';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    // Set the cookie to expire immediately, which will effectively remove it
    res.setHeader(
      'Set-Cookie',
      serialize('fb_access_token', '', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production', // Use secure cookies in production
        sameSite: 'strict', // Prevent CSRF attacks
        path: '/', // Cookie is accessible across your app
        maxAge: 0, // Expire the cookie immediately
      })
    );

    // const cookiesList = cookies();
    // cookiesList.delete('fb_access_token');

    // Send a response confirming the cookie has been removed
    res.status(200).json({ message: 'Facebook access token cookie removed.' });
  } else {
    // Handle unsupported methods
    res.status(405).json({ error: 'Method Not Allowed' });
  }
}
