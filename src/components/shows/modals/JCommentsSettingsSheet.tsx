import {
  Body1,
  Body2,
  BottomSheet,
  BottomSheetBody,
  BottomSheetCloseButton,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetOverlay,
  BottomSheetProps,
  BottomSheetTitle,
  Box,
  Button,
  Center,
  Spinner,
  VStack
} from '@jatango/design';
import React, { FC, useState } from 'react';
import { Close } from '@jatango/icons';
import {
  FbBusinessAccountByShopDocument,
  FbBusinessAccountByShopQuery,
  FbBusinessAccountByShopQueryVariables,
  FbBusinessAccountLivesByShopDocument,
  FbBusinessAccountLivesByShopQuery,
  FbBusinessAccountLivesByShopQueryVariables,
  useDisconnectFbBusinessAccountMutation,
  useFbBusinessAccountLivesByShopQuery
} from '@/api';
import { useAuth } from '@/lib';

export type JCommentsSettingsSheetProps = BottomSheetProps & { shopId: string };

const JCommentsSettingsSheet: FC<JCommentsSettingsSheetProps> = ({ isOpen, onClose, shopId, ...props }) => {
  const [reconnecting, setReconnecting] = useState<boolean>(false);
  const { data, loading } = useFbBusinessAccountLivesByShopQuery({
    variables: { shopId },
    skip: !isOpen
  });
  const [disconnectFbBusinessAccount, { loading: disconnecting }] = useDisconnectFbBusinessAccountMutation({
    update(client) {
      // Erase the business account from the cache
      client.writeQuery<FbBusinessAccountByShopQuery, FbBusinessAccountByShopQueryVariables>({
        query: FbBusinessAccountByShopDocument,
        variables: {
          shopId
        },
        data: {
          fbBusinessAccountByShop: null
        }
      });
      client.writeQuery<FbBusinessAccountLivesByShopQuery, FbBusinessAccountLivesByShopQueryVariables>({
        query: FbBusinessAccountLivesByShopDocument,
        variables: {
          shopId
        },
        data: {
          fbBusinessAccountByShop: null
        }
      });
    }
  });
  const { loginWithFbBusiness } = useAuth();

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} {...props}>
      <BottomSheetOverlay />
      <BottomSheetContent height="98%" maxHeight="calc(100vh - 0.5rem)" autoFocus={false}>
        <BottomSheetHeader>
          <BottomSheetCloseButton>
            <Close />
          </BottomSheetCloseButton>
          <BottomSheetTitle mr="3rem">JComments Settings</BottomSheetTitle>
        </BottomSheetHeader>
        <BottomSheetBody display="flex" flexDirection="column">
          {loading ? (
            <Center height="100%">
              <Spinner size="5rem" color="primary.500" />
            </Center>
          ) : (
            <>
              <VStack spacing="1rem" pb="2rem">
                <Body1>
                  JComments is enabled for your shop. To use JComments on Facebook Live, just go live on Facebook and
                  select &quot;Enable JComments&quot; in a Jatango show you want to use.
                </Body1>
                <Body1>JComments is currently enabled for the following Facebook pages:</Body1>
                <Box as="ul" fontFamily="body">
                  {data?.fbBusinessAccountByShop?.pages?.nodes?.map((page) => (
                    <Box key={page.id} as="li">
                      {page.name}
                    </Box>
                  ))}
                </Box>
                <Body2 color="gray.700">
                  If the page you&apos;re trying to use is not listed above, please reconnect your Meta Business Manager
                  account and give Jatango access to any pages you&apos;ve added using the button below.
                </Body2>
              </VStack>
              <VStack mt="auto" pb="1rem">
                <Button
                  variant="outline"
                  colorScheme="primary"
                  isLoading={reconnecting}
                  onPress={() => {
                    setReconnecting(true);
                    loginWithFbBusiness({
                      shopId,
                      fbBusinessAccountId: data?.fbBusinessAccountByShop!.id,
                      returnTo: window.location.pathname
                    });
                  }}
                >
                  Reconnect Facebook
                </Button>
                <Button
                  variant="outline"
                  colorScheme="red"
                  isLoading={disconnecting}
                  onPress={() =>
                    disconnectFbBusinessAccount({
                      variables: { input: { fbBusinessAccountId: data?.fbBusinessAccountByShop?.id! } }
                    }).then(() => onClose?.())
                  }
                >
                  Disconnect Facebook
                </Button>
              </VStack>
            </>
          )}
        </BottomSheetBody>
      </BottomSheetContent>
    </BottomSheet>
  );
};

export default JCommentsSettingsSheet;
