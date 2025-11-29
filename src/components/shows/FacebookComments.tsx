import React, { FC, useEffect, useState } from 'react';
import { Body2, Box, Button, Checkbox, Flex, HStack, Spinner, VStack } from '@jatango/design';
import { useAuth } from '@/lib';
import { FbLiveFragment, useFbBusinessAccountLivesByShopQuery, useShopBySlug } from '@/api';
import { useRouter } from 'next/router';
import SelectLiveSheet from '@/components/shows/modals/SelectLiveSheet';
import FbBusinessPopup from '@/components/shows/modals/FbBusinessPopup';
import AboutJCommentsSheet from '@/components/shows/modals/AboutJCommentsSheet';
import NoLivesFoundAlert from '@/components/shows/modals/NoLivesFoundAlert';
import FoundLiveAlert from '@/components/shows/modals/FoundLiveAlert';

export type FacebookCommentsProps = {
  onSelectLive: (live: FbLiveFragment | null) => void;
  hideDescription?: boolean;
  enablingComments?: boolean;
};

const FacebookComments: FC<FacebookCommentsProps> = ({ onSelectLive, hideDescription, enablingComments, ...props }) => {
  const { query } = useRouter();
  const [fbCommentsEnabled, setFbCommentsEnabled] = useState<boolean>(false);
  const [selectedLive, setSelectedLive] = useState<FbLiveFragment>();
  const [isLivePickerOpen, setIsLivePickerOpen] = useState<boolean>(false);
  const [isBusinessPopupOpen, setIsBusinessPopupOpen] = useState<boolean>(false);
  const [aboutCommentsOpen, setAboutCommentsOpen] = useState<boolean>(false);
  const { shop } = useShopBySlug(query.shopSlug as string);
  const { data, loading } = useFbBusinessAccountLivesByShopQuery({
    variables: { shopId: shop?.id! },
    skip: !Boolean(shop) || !fbCommentsEnabled,
    fetchPolicy: 'network-only'
  });
  const { loginWithFbBusiness } = useAuth();

  useEffect(() => {
    if (data?.fbBusinessAccountByShop?.pages?.nodes) {
      const lives = [];
      for (const page of data?.fbBusinessAccountByShop?.pages?.nodes) {
        for (const live of page.lives?.nodes!) {
          lives.push(live);
        }
      }
      if (lives.length === 1) {
        setSelectedLive(lives[0]);
      }
    }
    if (!data?.fbBusinessAccountByShop && fbCommentsEnabled) {
      setIsBusinessPopupOpen(true);
    }
  }, [data]);

  const totalLives = data?.fbBusinessAccountByShop?.pages?.nodes?.reduce(
    (prev, next) => next.lives?.nodes?.length! + prev,
    0
  );

  let facebookCommentsContent = null;
  if (fbCommentsEnabled) {
    if (!loading) {
      if (data?.fbBusinessAccountByShop) {
        if (selectedLive) {
          facebookCommentsContent = (
            <FoundLiveAlert
              live={selectedLive}
              isOpen
              loading={enablingComments}
              onEnable={() => onSelectLive?.(selectedLive)}
            />
          );
        } else if (totalLives !== 0) {
          facebookCommentsContent = (
            <Button colorScheme="primary" variant="outline" buttonSize="md" onPress={() => setIsLivePickerOpen(true)}>
              Select Facebook Live
            </Button>
          );
        } else {
          facebookCommentsContent = (
            <NoLivesFoundAlert
              isOpen
              pages={data?.fbBusinessAccountByShop?.pages?.nodes ?? []}
              onReconnect={() => {}}
              onClose={() => setFbCommentsEnabled(false)}
            />
          );
        }
      }
    }
  }
  return (
    <VStack width="100%" {...props}>
      <Flex height="1.5rem" alignItems="center">
        {loading ? (
          <HStack alignItems="center" spacing="0.5rem">
            <Spinner size="1.25rem" colorScheme="gray" />
            <Body2 bold color="gray.700">
              Searching for lives...
            </Body2>
          </HStack>
        ) : (
          <Checkbox colorScheme="primary" onChange={setFbCommentsEnabled}>
            Enable JComments
          </Checkbox>
        )}
      </Flex>
      {!hideDescription && (
        <Body2 color="gray.700">
          On supported social media platforms such as Facebook, JComments allow customers to reserve products just by
          typing a comment.{' '}
          <Box as="span" color="primary.500" onClick={() => setAboutCommentsOpen(true)}>
            Learn more
          </Box>
        </Body2>
      )}
      {facebookCommentsContent}
      <AboutJCommentsSheet isOpen={aboutCommentsOpen} onClose={() => setAboutCommentsOpen(false)} />
      <SelectLiveSheet
        isOpen={isLivePickerOpen}
        onClose={() => {
          setIsLivePickerOpen(false);
        }}
        pages={data?.fbBusinessAccountByShop?.pages?.nodes}
        onSelect={setSelectedLive}
      />
      <FbBusinessPopup
        isOpen={isBusinessPopupOpen}
        onClose={() => {
          setIsBusinessPopupOpen(false);
          setFbCommentsEnabled(false);
        }}
        onConnect={() => loginWithFbBusiness({ shopId: shop?.id!, returnTo: window.location.pathname })}
      />
    </VStack>
  );
};

export default FacebookComments;
