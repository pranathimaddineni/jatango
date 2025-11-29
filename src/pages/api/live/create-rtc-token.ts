

import { NextApiRequest, NextApiResponse } from 'next';
import { RtcTokenBuilder } from '@/lib/utils/agora/RtcTokenBuilder2';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { uid, role } = req.body;

    // Your Agora credentials
    const appId = process.env.AGORA_APP_ID as string;
    const appCertificate = process.env.AGORA_APP_CERTIFICATE as string;

    if (!appId || !appCertificate) {
      console.log('Agora credentials missing in environment variables')
      return res.status(500).json({ error: 'Agora credentials missing in environment variables' });
    }

    // Token validity time in seconds
    const tokenExpirationInSecond = 3600; // 1 hour
    // The validity time of all permissions in seconds
    const privilegeExpirationInSecond = 3600; // 1 hour
    

    try {
      // Generate token with UID
      const tokenWithUid = RtcTokenBuilder.buildTokenWithUid(
        appId,
        appCertificate,
        '*', // Channel name
        uid,
        role === 'host' ? 1 : 2, // 1 for host, 2 for audience
        tokenExpirationInSecond,
        privilegeExpirationInSecond
      );

      // Return the token
      return res.status(200).json({ token: tokenWithUid });
    } catch (error) {
      console.log("Error generating token:", error)
      console.error('Error generating token:', error);
      return res.status(500).json({ error: 'Error generating token' });
    }
  } else {
    // If the request method is not POST, return a 405 error
    return res.status(405).json({ error: 'Method Not Allowed' });
  }
}
