import { ParsedUrlQuery } from 'querystring';
import { ApolloClient, ApolloQueryResult, Reference, FetchResult } from '@apollo/client';
import { GetServerSidePropsContext } from 'next';
import { Maybe, PageInfo } from '@/api';

export type ServerSideQuery<R = any, Q extends ParsedUrlQuery = ParsedUrlQuery> = (
  client: ApolloClient<object>,
  context: GetServerSidePropsContext<Q>
) => Promise<ApolloQueryResult<R> | FetchResult<R> | undefined | null>;

export type ReferenceNode = {
  node: Reference;
  cursor: string;
};

export type ReferenceConnection = {
  __typename?: string;
  edges?: Maybe<Array<ReferenceNode>>;
  pageInfo: PageInfo;
};
