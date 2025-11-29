import { withSession } from '@/ssr';
import React, { useEffect } from 'react';
import ShopLayout from '@/layouts/ShopLayout';
import { Page } from '@/lib';
import { Center, Paragraph, Spinner, VStack, Button } from '@jatango/design';
import { CheckCircle, CloseCircle } from '@jatango/icons';
import { toGidString, useAcceptAffiliateInvite } from '@/api';
import { useRouter } from 'next/router';

const AcceptAffiliateInvitePage: Page = () => {
  const { query, push } = useRouter();
  const [acceptAffiliateInvite, { show, errors }] = useAcceptAffiliateInvite();

  useEffect(() => {
    acceptAffiliateInvite({
      showId: toGidString('Show', query.showId as string)
    }).then(() => {
      console.log('Invite accepted');
    });
  }, []);

  if (errors) {
    let error = 'Error accepting invite';
    switch (errors[0].__typename) {
      case 'AffiliateInviteAlreadyAcceptedError':
        error = 'Invite already accepted';
        break;
    }

    return (
      <Center minHeight="30rem">
        <VStack alignItems="center">
          <CloseCircle color="red.500" size="3.5rem" />
          <Paragraph color="red.500">{error}</Paragraph>
        </VStack>
      </Center>
    );
  }

  return (
    <Center minHeight="30rem">
      {!show ? (
        <VStack alignItems="center">
          <Spinner color="primary.500" size="5rem" />
          <Paragraph>Accepting invite...</Paragraph>
        </VStack>
      ) : (
        <VStack alignItems="center">
          <CheckCircle color="green.600" size="3.5rem" />
          <Paragraph color="green.600" mb="1rem">
            Invite Accepted
          </Paragraph>
          <Button colorScheme="primary" onPress={() => push(`/${show!.affiliateShop!.slug}/shows/${show!.slug}`)}>
            View show
          </Button>
        </VStack>
      )}
    </Center>
  );
};

AcceptAffiliateInvitePage.layout = (props) => <ShopLayout lockBodyScroll {...props} />;

export default AcceptAffiliateInvitePage;

export const getServerSideProps = withSession();
