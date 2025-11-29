import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Box, Heading, Grid, Center, Spinner, VStack, Heading5, Paragraph, theme } from '@jatango/design';
import { getSession, withPageAuthRequired } from '@auth0/nextjs-auth0';
import { Page, useAuth } from '@/lib';
import { withQueries, withTranslations } from '@/ssr';
import { useViewerShops, viewerQuery } from '@/api';
import { AccountLayout } from '@/layouts';
import ShopItem from '@/components/ShopItem';
import EmptyStreet from '@/img/empty-street.svg';
import { useUser } from '@auth0/nextjs-auth0';

const AccountPage: Page = () => {
  const { push, query } = useRouter();
  const { shops, loading } = useViewerShops();
  const { user }: any = useUser();

  useEffect(() => {
    if (query?.returnTo) {
      push(`${query?.returnTo}`);
    }
  }, [query?.returnTo]);

  useEffect(() => {
    // Whenever the user signs in, there will be a code param passed on redirect
    // Below logic will prevent redirection on every visit to the /account route just when the phone number is unverified
    if (query.code && user) {
      if (!user.user_metadata.is_phone_verified) {
        push('/signup/validate-phone');
      }
    }
  }, [query?.code, user]);

  return (
    <Box p="4" maxWidth="430px" margin="0 auto">
      {loading || query?.returnTo ? (
        <Center minHeight="20rem" width="100%">
          <Spinner colorScheme="primary" size="5rem" />
        </Center>
      ) : (
        <>
          {!Boolean(shops.length) ? (
            <Center height="100%" position="relative">
              <VStack p="2rem" alignItems="center" spacing="2rem">
                <Box>
                  <EmptyStreet />
                </Box>
                <VStack>
                  <Heading5 textAlign="center" color="primary.500">
                    No Shops
                  </Heading5>
                  <Paragraph textAlign="center" color="gray.700" lineHeight="1.75rem">
                    Create a shop to start selling live.
                  </Paragraph>
                  <Paragraph textAlign="center" color="gray.700" lineHeight="1.75rem">
                    If you want to become a seller, please contact us at{' '}
                    <a style={{ color: theme.colors.primary[500] }} href="mailto:support@jatango.com">
                      support@jatango.com
                    </a>{' '}
                    or message us on Facebook{' '}
                    <a style={{ color: theme.colors.primary[500] }} href="https://facebook.com/JatangoLive">
                      @JatangoLive
                    </a>
                    .
                  </Paragraph>
                  <Paragraph textAlign="center" color="gray.700" lineHeight="1.75rem">
                    If you have any additional questions, please call us at:{' '}
                    <a style={{ color: theme.colors.primary[500] }} href="tel:+14405545304">
                      (440) 554-5304
                    </a>
                    .
                  </Paragraph>
                </VStack>
              </VStack>
            </Center>
          ) : (
            <VStack>
              <Heading level={5}>My Shops</Heading>
              <Grid>
                {shops.map((shop) => (
                  <ShopItem key={shop.id} onClick={() => push(`/${shop.slug}`)} shop={shop} />
                ))}
              </Grid>
            </VStack>
          )}
        </>
      )}
    </Box>
  );
};

AccountPage.layout = AccountLayout;

export default AccountPage;

export const getServerSideProps = withTranslations(withPageAuthRequired(), ['accounts', 'navigation']);
