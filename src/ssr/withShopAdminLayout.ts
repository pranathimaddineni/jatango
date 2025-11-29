import { GetServerSideProps } from 'next';
import { withPageAuthRequired } from '@auth0/nextjs-auth0';
import { viewerQuery, shopBySlugQuery } from '@/api';
import { withQueries, withTranslations } from '@/ssr';
import { ServerSideQuery } from '@/lib';
import { CustomTypeOptions } from 'react-i18next';

export function withShopAdminLayout(options?: {
  getServerSideProps?: GetServerSideProps;
  queries?: ServerSideQuery[];
  disableShopBySlugQuery?: boolean;
  translations?: (keyof CustomTypeOptions['resources'])[];
  returnTo?: string;
}) {
  return withTranslations(
    withPageAuthRequired({
      getServerSideProps: async (context) => {
        const queries = [viewerQuery];
        if (!options?.disableShopBySlugQuery) queries.push(shopBySlugQuery);
        if (options?.queries) queries.push(...options.queries);

        const queriesResult = await withQueries(...queries)(context);
        const result = (await options?.getServerSideProps?.(context)) ?? { props: {} };
        return {
          ...queriesResult,
          ...result,
          props: {
            ...(queriesResult as any)?.props,
            ...(result as any)?.props
          }
        };
      },
      returnTo: options?.returnTo
    }),
    ['navigation', 'products', 'categories', ...(options?.translations ?? [])]
  );
}
