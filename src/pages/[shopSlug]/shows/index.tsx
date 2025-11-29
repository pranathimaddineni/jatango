import React from 'react';
import { Page } from '@/lib';
import { withShopAdminLayout } from '@/ssr';
import { ShopAdminLayout } from '@/layouts';
import { useRouter } from 'next/router';
import { useShopBySlug, useShopShows } from '@/api';
import ShowList from '@/components/shows/ShowList';
import { AutoSizer } from 'react-virtualized';
import { Body1, Box, Center, Heading5, Paragraph, Spinner, VStack } from '@jatango/design';
import EmptyScreen from '@/img/empty-screen.svg';
import styled from 'styled-components';
import Fab from '../../../componentsV2/buttons/Fab';
import { Add } from '@mui/icons-material';
import { useUser } from '@auth0/nextjs-auth0';

const AdminShowsPage: Page = () => {
  const { query, push } = useRouter();
  const { shop } = useShopBySlug(query.shopSlug as string);
  const { loading, shows, hasMoreShows, fetchMoreShows, fetchingMoreShows } = useShopShows(shop?.id!, {
    skip: !Boolean(shop?.id)
  });
  const { user } = useUser();

  const baseShopPath = `/${query.shopSlug}`;

  if (loading) {
    return (
      <Center height="100%">
        <Spinner size="5rem" colorScheme="primary" />
      </Center>
    );
  }

  if (shows.length === 0) {
    return (
      <>
      
      
      <Center height="100%" position="relative">
        <VStack p="2rem" alignItems="center" spacing="2rem">
          <Box>
            <EmptyScreen />
          </Box>
          <VStack>
            <Heading5 textAlign="center" color="primary.500">
              No Shows
            </Heading5>
            <Paragraph textAlign="center" color="gray.700" lineHeight="1.75rem">
              Create a show to sell your products to customers.
            </Paragraph>
          </VStack>
        </VStack>
         <VStack position="absolute" bottom="10rem" alignItems="center">
                 <Body1 color="gray.800">Click on + button to create a show.</Body1>
               </VStack>
      </Center>
      <ButtonBox>
          <Fab onClick={() => push(`${baseShopPath}/shows/create`)}>{<Add />}</Fab>
        </ButtonBox>
      </>
      
    );
  }

  return (
    <Box flex="1" maxWidth={{ base: '100%', md: '430px' }} margin="0 auto" width="100%" height="100%">
      <AutoSizerContainer>
        <AutoSizer>
          {({ height, width }) => (
            <ShowList
              height={height}
              width={width}
              loading={loading}
              shows={shows}
              hasMoreShows={hasMoreShows}
              fetchMoreShows={fetchMoreShows}
              fetchingMoreShows={fetchingMoreShows}
              onOpen={(show) => push(`/${query.shopSlug}/shows/${show.slug}?uid=${user?.["https://jatango.com/id"] as string}`)}
            />
          )}
        </AutoSizer>
        <ButtonBox>
          <Fab onClick={() => push(`${baseShopPath}/shows/create`)}>{<Add />}</Fab>
        </ButtonBox>
      </AutoSizerContainer>
    </Box>
  );
};

AdminShowsPage.layout = (props) => <ShopAdminLayout lockBodyScroll {...props} />;

export default AdminShowsPage;

export const getServerSideProps = withShopAdminLayout();

const AutoSizerContainer = styled(Box)`
  width: 100%;
  height: 100%;
`;

const ButtonBox = styled(Box)`
  position: fixed;
  right: 16px;
  bottom: 84px;
  z-index: 500;

  @media (min-width: 1024px) {
    position: fixed;
    right: 35%;
    bottom: 5%;
    gap: 16px;
    transform: translate(-50%, -50%);
    width: auto;
  }
`;


