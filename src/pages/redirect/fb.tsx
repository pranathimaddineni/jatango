import React, { useEffect } from 'react';
import { GetServerSideProps } from 'next';
import { serialize } from 'cookie'; // To serialize cookies
import PageLoading from '../../componentsV2/loading/PageLoading';
import { useRouter } from 'next/router';
import { useUpdateShop } from '../../api';

interface FbRedirectProps {
  error?: string;
  redirectTo?: string;
  idsAndTokens: { tokens: string[], ids: string[] };
  shopId?: string;
}

const FbRedirect = ({ error, redirectTo, idsAndTokens, shopId }: FbRedirectProps) => {
  const { query } = useRouter();
  const [updateShop, { error: updateShopError }] = useUpdateShop();

  const addTokensAndHandleRedirect = async () => {
    if (shopId && idsAndTokens?.tokens?.length > 0) {
      await updateShop({
        "shopId": shopId,
        "fbPageAccessToken": idsAndTokens.tokens,
        "fbPageId": idsAndTokens.ids
      })

      if (!error && !updateShopError) {
        window.location.assign(redirectTo as string);
      } else {
        const redirectUrl = `${window.location.origin}${query.state as string}`;
        setTimeout(() => {
          window.location.assign(redirectUrl);
        }, 2000);
      }

    }
  }

  useEffect(() => {
    addTokensAndHandleRedirect();
  }, [redirectTo, error, shopId, idsAndTokens]);

  return (
    <PageLoading open text={error ? "We encountered a problem. Taking you back..." : "Authenticating Facebook..."} />
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { query, req, res } = context;

  const url = new URL(req.url!, `http://${req.headers.host}`);
  // const path = url.searchParams.get('state') ?? "/";
  // const shopId = url.searchParams.get('shopId') ?? "";

  const state = query.state ? JSON.parse(decodeURIComponent(query.state as string)) : {};
  const shopId = state.shopId ?? "";
  const path = state.returnPath ?? "/";


  const protocol = req.headers['x-forwarded-proto'] || 'http';
  const host = req.headers.host;
  const origin = `${protocol}://${host}`;

  if (!query.code) {
    return { props: { error: 'Authorization code not found.' } };
  }

  const code = query.code as string;
  const redirectUri = `${origin}/redirect/fb`;

  // Step 1: Get User Access Token
  const facebookAccessTokenUrl = `https://graph.facebook.com/v18.0/oauth/access_token?client_id=${process.env.FACEBOOK_APP_ID}&redirect_uri=${encodeURIComponent(redirectUri)}&client_secret=${process.env.FACEBOOK_APP_SECRET}&code=${code}`;

  try {
    const response = await fetch(facebookAccessTokenUrl);
    if (!response.ok) throw new Error('Failed to fetch user access token.');

    const data = await response.json();
    const userAccessToken = data.access_token;

    // Step 2: Get Pages Managed by the User
    const pagesResponse = await fetch(
      `https://graph.facebook.com/v18.0/me/accounts?fields=id,name,access_token,picture{url}`,
      {
        headers: { Authorization: `Bearer ${userAccessToken}` },
      }
    );


    if (!pagesResponse.ok) throw new Error('Failed to fetch pages.');

    const pagesData = await pagesResponse.json();

    if (!pagesData.data || pagesData.data.length === 0) {
      throw new Error('No pages found for this user.');
    }

    // Extract Page Access Tokens
    const pages = pagesData.data.map((page: any) => ({
      id: page.id,
      name: page.name,
      access_token: page.access_token,
      profile_picture: page.picture?.data?.url || '', // Add profile picture
    }));


    // const idsAndTokens = pagesData.data.reduce(
    //   (acc: { tokens: string[]; ids: string[] }, page: any) => {
    //     acc.tokens.push(page.access_token);
    //     acc.ids.push(page.id);
    //     return acc;
    //   },
    //   { tokens: [], ids: [] }
    // );

    const idsAndTokens = {
      tokens: [pages[0].access_token],
      ids: [pages[0].id]
    }

    // Store Page Access Tokens in Cookie
    // res.setHeader(
    //   'Set-Cookie',
    //   serialize('fb_page_tokens', JSON.stringify(pages), {
    //     httpOnly: true,
    //     secure: process.env.NODE_ENV === 'production',
    //     sameSite: 'strict',
    //     path: '/',
    //     maxAge: 60 * 60 * 24 * 60, // 60 days
    //   })
    // );

    return {
      props: {
        redirectTo: path,
        idsAndTokens: idsAndTokens,
        shopId: shopId
      },
    };
  } catch (error: any) {
    return {
      props: {
        error: error.message || 'An unexpected error occurred.',
        redirectTo: "/",
      },
    };
  }
};

export default FbRedirect;