import { GetServerSideProps } from 'next';
import { ParsedUrlQuery } from 'querystring';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { CustomTypeOptions } from 'react-i18next';

export function withTranslations<
  P extends { [key: string]: any } = { [key: string]: any },
  Q extends ParsedUrlQuery = ParsedUrlQuery
>(
  getServerSideProps?: GetServerSideProps<P, Q>,
  additional: (keyof CustomTypeOptions['resources'])[] = []
): GetServerSideProps<P, Q> {
  return async (context) => {
    const result = (await getServerSideProps?.(context)) || { props: {} as P };
    const translations = await serverSideTranslations(context.locale || 'en', ['common', ...(additional as any[])]);

    if ((result as { props: P }).props) {
      return {
        ...result,
        props: {
          ...translations,
          ...(result as { props: P }).props
        }
      };
    }
    return result;
  };
}
