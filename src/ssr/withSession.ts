import { GetServerSideProps, GetServerSidePropsContext } from 'next';
import { getSession } from '@auth0/nextjs-auth0';

export function withSession(getServerSideProps?: GetServerSideProps) {
  return async (context: GetServerSidePropsContext) => {
    const session = getSession(context.req, context.res);
    let ret: any = { props: {} };
    if (getServerSideProps) {
      ret = await getServerSideProps(context);
    }
    return { ...ret, props: { ...ret.props, user: session?.user ?? null } };
  };
}
