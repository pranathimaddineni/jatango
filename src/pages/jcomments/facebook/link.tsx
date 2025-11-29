import { Page } from '@/lib';
import { Body1, Center, Heading5, Spinner, VStack } from '@jatango/design';
import React, { useEffect, useState } from 'react';
import { atob } from 'buffer';
import {
  FbPageUserByCommentDocument,
  FbPageUserByCommentQuery,
  FbPageUserByCommentQueryVariables,
  useLinkFbPageUserMutation
} from '@/api';
import { useRouter } from 'next/router';
import { CheckCircle, CloseCircle } from '@jatango/icons';
import { withApollo } from '@/ssr';
import { withPageAuthRequired } from '@auth0/nextjs-auth0';

type Payload = {
  commentId: string;
  liveId: string;
  showId: string;
  returnTo: string;
};

const FbJCommentsLoginPage: Page = () => {
  const [success, setSuccess] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { query, replace } = useRouter();
  const [linkFbPageUser] = useLinkFbPageUserMutation();

  useEffect(() => {
    const loginUser = async () => {
      // Get the link payload
      const payload: Payload = JSON.parse(window.atob(query.payload as string));

      try {
        // Link the facebook page user
        const { data } = await linkFbPageUser({
          variables: {
            commentId: payload.commentId
          }
        });

        if (data?.linkFbPageUser?.errors) {
          console.error('Error linking Facebook page user:', data?.linkFbPageUser?.errors);
          setErrorMessage('Error liking Facebook user.');
          return;
        }
      } catch (error) {
        console.error('Error linking Facebook page user:', error);
        setErrorMessage('Error liking Facebook user.');
        return;
      }

      setSuccess(true);
      // Redirect to the return URL
      await replace(payload.returnTo);
    };
    if (query.payload) loginUser();
  }, [query]);

  if (success) {
    return (
      <Center height="100vh" p="1rem">
        <VStack alignItems="center">
          <CheckCircle color="green.600" size="5rem" />
          <Heading5 textAlign="center" maxWidth="20rem" color="green.600">
            Logged in Successfully
          </Heading5>
        </VStack>
      </Center>
    );
  }

  if (errorMessage) {
    return (
      <Center height="100vh" p="1rem">
        <VStack alignItems="center">
          <CloseCircle color="red.600" size="5rem" />
          <Heading5 textAlign="center" maxWidth="14rem" color="red.600">
            Oh No! something went wrong!
          </Heading5>
          <Body1 textAlign="center" maxWidth="16rem" color="gray.800">
            {errorMessage}
          </Body1>
        </VStack>
      </Center>
    );
  }

  return (
    <Center height="100vh">
      <Spinner size="5rem" colorScheme="primary" />
    </Center>
  );
};

export default FbJCommentsLoginPage;

export const getServerSideProps = withPageAuthRequired({
  getServerSideProps: withApollo(async (client, params) => {
    if (params.query.payload) {
      try {
        // Get the link payload
        const payload: Payload = JSON.parse(atob(params.query.payload as string));

        // Check if the user is already linked
        const { data, error } = await client.query<FbPageUserByCommentQuery, FbPageUserByCommentQueryVariables>({
          query: FbPageUserByCommentDocument,
          variables: {
            commentId: payload.commentId
          }
        });

        // Do nothing if there is an error
        if (error) return { props: {} };

        // If we have an existing user, redirect to the return URL
        if (data?.fbPageUserByComment) {
          return {
            props: {},
            redirect: {
              destination: payload.returnTo
            }
          };
        }
      } catch {}
    }
    // Do nothing if there is no payload
    return { props: {} };
  })
});
