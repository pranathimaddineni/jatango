import { withSession } from '@/ssr';
import React, { useEffect } from 'react';
import ShopLayout from '@/layouts/ShopLayout';
import { Page } from '@/lib';
import { Center, Paragraph, Spinner, VStack } from '@jatango/design';
import { CloseCircle } from '@jatango/icons';
import { toGidString, useDeclineAffiliateInvite } from '@/api';
import { useRouter } from 'next/router';

const AcceptAffiliateInvitePage: Page = () => {
  const { query } = useRouter();
  const [declineAffiliateInvite, { show }] = useDeclineAffiliateInvite();

  useEffect(() => {
    declineAffiliateInvite({
      showId: toGidString('Show', query.showId as string)
    }).then(() => {
      console.log('Invite declined');
    });
  }, []);

  return (
    <Center minHeight="30rem">
      {!show ? (
        <VStack alignItems="center">
          <Spinner color="primary.500" size="5rem" />
          <Paragraph>Declining invite...</Paragraph>
        </VStack>
      ) : (
        <VStack alignItems="center">
          <CloseCircle color="orange.500" size="3.5rem" />
          <Paragraph color="orange.500" mb="1rem">
            Invite Declined
          </Paragraph>
        </VStack>
      )}
    </Center>
  );
};

AcceptAffiliateInvitePage.layout = (props) => <ShopLayout lockBodyScroll {...props} />;

export default AcceptAffiliateInvitePage;

export const getServerSideProps = withSession();
