import React, { useEffect } from 'react';
import { Page, useAuth } from '@/lib';
import { Center, Paragraph, Spinner, VStack } from '@jatango/design';
import { useRouter } from 'next/router';
import { withSession, withTranslations } from '@/ssr';

const LogoutPage: Page = () => {
  const { push } = useRouter();
  const { logout, user, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (user) {
        logout();
      } else {
        push('/');
      }
    }
  }, [user, loading]);

  return (
    <Center height="100vh" width="100vw">
      <VStack alignItems="center">
        <Spinner colorScheme="primary" size="5rem" />
        <Paragraph color="gray.700">Logging out...</Paragraph>
      </VStack>
    </Center>
  );
};

export const getServerSideProps = withSession(withTranslations());

export default LogoutPage;
