import { NextApiRequest, NextApiResponse } from 'next';
import { getApolloClient, getFbRedirectUri } from '@/lib';
import {
  ConnectFbBusinessAccountDocument,
  ConnectFbBusinessAccountMutation,
  ConnectFbBusinessAccountMutationVariables,
  ReconnectFbBusinessAccountDocument,
  ReconnectFbBusinessAccountMutation,
  ReconnectFbBusinessAccountMutationVariables
} from '@/api';

export type FbBusinessAccountState = {
  returnTo: string;
  shopId: string;
  fbBusinessAccountId?: string;
};

export default async function registerHandler(req: NextApiRequest, res: NextApiResponse) {
  const redirectUri = getFbRedirectUri(req);

  let state: FbBusinessAccountState = {
    returnTo: '/',
    shopId: ''
  };
  try {
    state = JSON.parse(req.query.state as string);
  } catch {
    return res.status(400).end('Error reading state variable');
  }

  if (!state.shopId) {
    return res.status(400).end('Missing value for state.shopId');
  }

  if (req.statusCode != 200) {
    res.status(req.statusCode!);
  }

  // Fetch the access token given the code
  const tokenResponse = await fetch(
    `https://graph.facebook.com/v15.0/oauth/access_token?client_id=${process.env.FB_CLIENT_ID}&redirect_uri=${redirectUri}&client_secret=${process.env.FB_CLIENT_SECRET}&code=${req.query.code}`
  );
  const json = await tokenResponse.json();

  // Get the Apollo client
  const client = await getApolloClient(req, res);

  try {
    if (!state.fbBusinessAccountId) {
      // Connect a new account
      const { data } = await client.mutate<ConnectFbBusinessAccountMutation, ConnectFbBusinessAccountMutationVariables>(
        {
          variables: {
            accountInput: {
              shopId: state.shopId,
              token: json.access_token
            }
          },
          mutation: ConnectFbBusinessAccountDocument
        }
      );
      if (!data?.connectFbBusinessAccount.fbBusinessAccount?.id) {
        console.error(data?.connectFbBusinessAccount?.errors);
        return res.status(500).end('error connecting jcomments business account');
      }
    } else {
      // Reconnect an existing account
      const { data } = await client.mutate<
        ReconnectFbBusinessAccountMutation,
        ReconnectFbBusinessAccountMutationVariables
      >({
        variables: {
          input: {
            fbBusinessAccountId: state.fbBusinessAccountId!,
            token: json.access_token
          }
        },
        mutation: ReconnectFbBusinessAccountDocument
      });
      if (!data?.reconnectFbBusinessAccount.fbBusinessAccount?.id) {
        console.error(data?.reconnectFbBusinessAccount?.errors);
        return res.status(500).end('error reconnecting jcomments business account');
      }
    }
  } catch (error: any) {
    console.log(error);
    return res.status(500).end(error.message);
  }
  res.status(200).send('Success');
}
