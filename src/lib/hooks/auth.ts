import { useRouter } from 'next/router';
import { useUser } from '@auth0/nextjs-auth0';
import { FbBusinessAccountState } from '@/pages/api/auth/fb-business/auth';
import { auth } from '../../../auth0.config';

export type SocialConnection = 'Facebook';

export function useAuth() {
  const { asPath } = useRouter();
  const { user, isLoading } = useUser();

  return {
    loading: isLoading,
    isLoggedIn: Boolean(user),
    user,
    loginUrl: `/api/auth/login?returnTo=${asPath}`,
    logoutUrl: '/api/auth/logout',
    login: (returnTo?: string) => {
      window.location.assign(`/api/auth/login?returnTo=${returnTo ?? asPath}`);
    },
    loginWithEmail: (email: string, returnTo?: string) => {
      window.location.assign(`/api/auth/login/email?email=${email}&returnTo=${returnTo ?? asPath}`);
    },
    loginWithSocial: (connection: SocialConnection, returnTo?: string) => {
      window.location.assign(`/api/auth/login/${connection}?returnTo=${returnTo ?? asPath}`);
    },
    loginWithFbBusiness: (state: FbBusinessAccountState) => {
      window.location.assign(`/api/auth/fb-business/login?state=${JSON.stringify(state)}`);
    },
    signup: (email?: string | null, returnTo?: string) => {
      auth.authorize({
        'screen_hint': 'signup',
        redirectUri: returnTo,
      })
    },
    logout: () => {
      window.location.assign('/api/auth/logout');
    }
  };
}
