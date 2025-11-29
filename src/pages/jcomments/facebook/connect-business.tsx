import { Page } from '@/lib';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Body1, Body2, Center, Heading5, Spinner, VStack } from '@jatango/design';
import { CheckCircle, CloseCircle } from '@jatango/icons';
import { FbBusinessAccountState } from '@/pages/api/auth/fb-business/auth';

const ConnectFbBusinessPage: Page = () => {
  const [success, setSuccess] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { query, replace } = useRouter();

  useEffect(() => {
    const connectBusinessAccount = async () => {
      if (!query.state) {
        setErrorMessage('Missing state parameter.');
        return;
      }

      // Extract the state parameter
      const state: FbBusinessAccountState = JSON.parse(query.state as string);

      try {
        const response = await fetch(`/api/auth/fb-business/auth?code=${query.code}&state=${query.state}`);
        if (response.status !== 200) {
          console.error('Error linking Business account:', await response.text());
          setErrorMessage('Error linking Meta Business Manager account.');
        } else {
          console.info('Successfully linked Meta Business Account');
          setSuccess(true);
          // Redirect to the return URL
          await replace(state.returnTo);
        }
      } catch (error) {
        console.error('Error linking Business account:', error);
        setErrorMessage('Error linking Meta Business Manager account.');
      }
    };

    // Don't try to connect if there is an error
    if (query.code && !query.error) {
      connectBusinessAccount();
    }
  }, [query]);

  if (success) {
    return (
      <Center height="100vh" p="1rem">
        <VStack alignItems="center">
          <CheckCircle color="green.600" size="5rem" />
          <Heading5 textAlign="center" maxWidth="20rem" color="green.600">
            Business Account Linked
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

  if (query.error) {
    return (
      <Center height="100vh" p="1rem">
        <VStack alignItems="center">
          <CloseCircle color="red.600" size="5rem" />
          <Heading5 textAlign="center" maxWidth="14rem" color="red.600">
            Oh No! something went wrong!
          </Heading5>
          {query.error_description && (
            <Body1 bold textAlign="center" maxWidth="16rem" color="red.600">
              {query.error_description}
            </Body1>
          )}
          {query.error_code && (
            <Body2 textAlign="center" maxWidth="16rem" color="red.600">
              Facebook Error #{query.error_code}
            </Body2>
          )}
          <Body2 textAlign="center" maxWidth="18rem" color="gray.800">
            If you recently created your Meta Business Manager account, please wait at least 24 hours for Facebook to
            enable linking with external apps such as Jatango.
          </Body2>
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

export default ConnectFbBusinessPage;
