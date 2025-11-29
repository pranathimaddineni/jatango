import { ApolloClient, ApolloError } from '@apollo/client';
import { GetServerSideProps, GetServerSidePropsContext, GetServerSidePropsResult } from 'next';
import { ParsedUrlQuery } from 'querystring';
import { getAccessToken, getSession } from '@auth0/nextjs-auth0';
import { APOLLO_STATE_PROP_NAME, initializeApollo, ServerSideQuery } from '@/lib';

export function addApolloState<P extends { [key: string]: any } = { [key: string]: any }>(
  client: ApolloClient<any>,
  pageProps: GetServerSidePropsResult<P> = { props: {} as P }
): GetServerSidePropsResult<P> {
  if ((pageProps as { props: P })?.props) {
    (pageProps as any).props[APOLLO_STATE_PROP_NAME] = client.cache.extract();
  }

  return pageProps;
}

export function withApollo<
  P extends { [key: string]: any } = { [key: string]: any },
  Q extends ParsedUrlQuery = ParsedUrlQuery
>(
  getServerSideProps: (
    apolloClient: ApolloClient<any>,
    context: GetServerSidePropsContext<Q>
  ) => Promise<GetServerSidePropsResult<P>> | Promise<void>
) {
  const wrappedGetServerSideProps: GetServerSideProps<P, Q> = async (context) => {
    const session = getSession(context.req, context.res);
    const headers: Record<string, string> = {};

    try {
      if (session) {
        const { accessToken } = await getAccessToken(context.req, context.res);
        headers['Authorization'] = `Bearer ${accessToken}`;
      } else {
        headers['X-Api-Key'] = process.env.GUEST_API_KEY!;
      }

      const client = initializeApollo(null, headers);
      const result = await getServerSideProps(client, context);

      return addApolloState<P>(client, result || { props: {} as P });
    } catch {
      return {
        props: {} as P,
        // Redirect to logout page if there is an auth error
        redirect: '/api/auth/logout'
      };
    }
  };

  return wrappedGetServerSideProps;
}

export function withQueries<
  P extends { [key: string]: any } = { [key: string]: any },
  Q extends ParsedUrlQuery = ParsedUrlQuery
>(...queries: ServerSideQuery<Q>[]) {
  return withApollo<P, Q>(async (client, context) => {
    try {
      await Promise.all(queries.map((query) => query(client, context)));
    } catch (error) {
      if (error instanceof ApolloError) {
        if (error.networkError) {
          console.error('Error executing query:', error.networkError);
        } else {
          console.error('Error executing query:', error.graphQLErrors);
        }
      }
    }
  });
}
