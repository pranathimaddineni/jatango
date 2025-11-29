import React, { useCallback, useEffect, useState } from 'react';
import { Page } from '@/lib';
import { ShopAdminLayout } from '@/layouts';
import { useRouter } from 'next/router';
import {
  fbCommentsSessionByShowSlugQuery,
  getVariantsByBarcode,
  showBySlugQuery,
  useAddVariantCardToShow,
  useDisableFbComments,
  useEnableFbComments,
  useFbCommentsSessionByShow,
  useShowBySlug
} from '@/api';
import { withShopAdminLayout } from '@/ssr';
import ShowCardList from '@/components/shows/ShowCardList';
import { Body1, Body2, Box, Center, Checkbox, Flex, Heading5, HStack, Paragraph, VStack } from '@jatango/design';
import SearchProductsButton from '@/components/shows/buttons/SearchProductsButton';
import { useApolloClient } from '@apollo/client';
import { toast } from 'react-toastify';
import { AutoSizer } from 'react-virtualized';
import ShowLink from '@/components/shows/ShowLink';
import { ArrowDown, ArrowUp } from '@jatango/icons';
import EmptyStreet from '@/img/empty-street.svg';
import onScan from 'onscan.js';
import useSound from 'use-sound';
import SelectVariantSheet from '@/components/products/modals/SelectVariantSheet';
import TotalEarned from '@/components/shows/TotalEarned';
import FacebookComments from '@/components/shows/FacebookComments';
import DisableJCommentsAlert from '@/components/shows/modals/DisableJCommentsAlert';
import JCommentsErrorAlert from '@/components/shows/modals/JCommentsErrorAlert';
import { Divider, Stack, ThemeProvider, createTheme } from '@mui/material';
import Header from '../../../../componentsV2/headers/Header';
import MoneyIcon from '@/img/money.svg';
import ChevronRightIcon from '@/img/chevron-right.svg';
import { Paragraph as MUIParagraph } from '../../../../theme/text-variants';
import { colorTokens } from '../../../../theme/color-tokens';
import SnackbarComponent from '../../../../componentsV2/snackbars/Snackbar';
import OutlineButton from '../../../../componentsV2/buttons/OutlineButton';

const theme = createTheme({});

const ShowSlug: Page = () => {
  const { query, push } = useRouter();
  const client = useApolloClient();
  const [search, setSearch] = useState<boolean>(false);
  const [searchingProducts, setSearchingProducts] = useState<boolean>(false);
  const [showDisableCommentsAlert, setShowDisableCommentsAlert] = useState<boolean>(false);
  const [commentsError, setCommentsError] = useState<boolean>(false);
  const [commentsErrorMessage, setCommentsErrorMessage] = useState<string | null>(null);
  const [selectMultipleVariants, setSelectMultipleVariants] = useState<boolean>(false);
  const [selectedVariants, setSelectedVariants] = useState<string[]>([]);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [playChime] = useSound('/sounds/ding.mp3');
  const [chimeEnabled, setChimeEnabled] = useState<boolean>(false);
  const { show, cards, featuredCard, fetchMoreCards, hasMoreCards, fetchingMoreCards } = useShowBySlug(
    query.shopSlug as string,
    query.showSlug as string,
    {
      skipCardAddedSubscription: true,
      onProductQuantityChange(_, previous, next) {
        if (next.available < previous.available && chimeEnabled) {
          playChime();
        }
      }
    }
  );
  const [addVariantCardToShow] = useAddVariantCardToShow();
  const { fbCommentsSession } = useFbCommentsSessionByShow({
    showId: show?.id!,
    skip: !Boolean(show),
    onError(error, message) {
      console.error('Error with Facebook comments session:', error, message);
      setCommentsError(true);
      setCommentsErrorMessage(message);
    }
  });
  const [enableFbComments, { loading: enablingComments }] = useEnableFbComments();
  const [disableFbComments, { loading: disablingComments }] = useDisableFbComments();
  const addVariant = useCallback(
    async (variantId: string) => {
      if (!selectMultipleVariants) {
        setSearch(false);
      }
      setSelectedVariants(prev => [...prev, variantId]);
      await addVariantCardToShow({
        showId: show?.id!,
        variantId
      });
    },
    [addVariantCardToShow, selectMultipleVariants]
  );

  const onScanBarcode = useCallback(
    async (barcode: string) => {
      if (barcode && !searchingProducts) {
        setSearchingProducts(true);
        try {
          const variants = await getVariantsByBarcode(client, show?.shopId!, barcode);
          if (variants.length === 0) {
            throw new Error('No matching products found');
          } else {
            const variant = variants[0];
            await addVariant(variant.id!);
          }
        } finally {
          setSearchingProducts(false);
        }
      }
    },
    [show, client, searchingProducts]
  );

  useEffect(() => {
    // Attach onScan
    if (typeof window !== 'undefined') {
      console.info('Barcode scanner attached.');
      onScan.attachTo(document, {
        async onScan(scanned: string, _: number) {
          console.info(`Scanned: ${scanned}`);
          await toast.promise(onScanBarcode(scanned), {
            pending: 'Searching for products...',
            success: 'Product added!',
            error: 'Error finding product.'
          });
        },
        avgTimeByChar: 80,
        reactToKeyDown: true,
        reactToPaste: false,
        ignoreIfFocusOn: true
      });
      return () => {
        console.info('Barcode scanner detached.');
        onScan.detachFrom(document);
      };
    }
  }, []);

  const commentStatusColorDict = {
    ERROR: 'red.500',
    RETRYING: 'orange.500',
    RUNNING: 'green.500',
    STARTING: 'yellow.500',
    STOPPED: 'gray.500',
    STOPPING: 'orange.500'
  };

  let content;

  if (cards.length === 0) {
    content = (
      <Box height="100%" width="100%" position="relative">
        <VStack position="absolute" top="1rem" left="0" right="0" px="1.5rem">
          <Flex alignItems="center">
            <Body1 flex="1">Click the link above to copy it.</Body1>
            <ArrowUp size="1.5rem" color="gray.800" />
          </Flex>
          <Body2>You can paste this link in the description or a pinned comment in your live show.</Body2>
        </VStack>
        <Center height="100%" width="100%" pb="8rem">
          <VStack spacing="2rem" p="2rem" alignItems="center">
            <Box>
              <EmptyStreet />
            </Box>
            <Heading5 textAlign="center" color="primary.500">
              No Products
            </Heading5>
          </VStack>
        </Center>
        <Flex alignItems="center" position="absolute" bottom="5.5rem" px="2rem" left="0" right="0">
          <ArrowDown size="1.5rem" color="gray.800" />
          <Body1 flex="1" textAlign="center">
            Add products to your show.
          </Body1>
          <ArrowDown size="1.5rem" color="gray.800" />
        </Flex>
      </Box>
    );
  } else {
    content = (
      <AutoSizer>
        {({ height, width }) => (
          <ShowCardList
            height={height}
            width={width}
            show={show}
            shopSlug={query.shopSlug as string}
            cards={cards}
            featuredCard={featuredCard}
            fetchMoreCards={fetchMoreCards}
            hasMoreCards={hasMoreCards}
            fetchingMoreCards={fetchingMoreCards}
            type="seller"
            showNumbers={Boolean(process.env.NEXT_PUBLIC_ENABLE_JCOMMENTS)}
          />
        )}
      </AutoSizer>
    );
  }

  return (
    <>
      <ThemeProvider theme={theme}>
        <Stack position="fixed" top="0" width="100%" zIndex="100">
          <SnackbarComponent open={snackbarOpen} severity='success' description='Link Copied!' onClose={() => setSnackbarOpen(false)} autoHideDuration={3000} />
          <Header title="Show Details" shadow onBack={() => push(`/${query.shopSlug}/shows`)} secondaryAction={{
            component: (
              <Box paddingRight="24px">
                <OutlineButton size="small">Go Live</OutlineButton>
              </Box>
            ),
            action: () => push(`/${query.shopSlug}/shows/${query.showSlug}/go-live?uid=${query?.uid}`)
          }} />
        </Stack>
      </ThemeProvider>
      <Flex position="relative" height="100%" width="100%" flexDirection="column" mt="56px">
        <VStack p="0" pt="1rem" bg="white" boxShadow="md" zIndex={10} spacing="0">
          <HStack px="1rem" alignItems="center">
            <VStack spacing="0.5rem">
              <Paragraph bold flex="1">
                {show?.name}
              </Paragraph>
            </VStack>
          </HStack>
          <ShowLink showSlug={show?.slug ?? ''} shopSlug={(query.shopSlug as string) ?? ''} onLinkCopy={() => setSnackbarOpen(true)} />
          <Box px="1rem" height="1.5rem">
            <Checkbox isChecked={chimeEnabled} onChange={setChimeEnabled} colorScheme="primary">
              Enable sold chime
            </Checkbox>
          </Box>
          {show?.affiliateShop && (
            <VStack spacing="0.5rem" px="1rem">
              <Body1 bold>Affiliate shop</Body1>
              <Flex width="100%">
                <Body1>{show?.affiliateShop?.name}</Body1>
                <Body1 ml="auto" bold color={show?.inviteAccepted ? 'green.500' : 'primary.500'}>
                  {show?.inviteAccepted ? 'Invite Accepted' : 'Invite Pending'}
                </Body1>
              </Flex>
              <Body1>{Math.round(show?.commission! * 100.0)}% Commission</Body1>
              <Body1>Affiliate earned: ${show?.affiliateEarnings?.amount}</Body1>
            </VStack>
          )}
          {!fbCommentsSession ? (
            <Box bg="white" px="1rem" pt="0.5rem">
              <FacebookComments
                onSelectLive={async (selectedLive) => {
                  if (selectedLive) {
                    try {
                      const result = await enableFbComments({
                        showId: show!.id,
                        pageId: selectedLive?.pageId,
                        liveId: selectedLive.id
                      });
                      if (result.errors) {
                        console.error('Errors enabling Facebook comments:', result.errors);
                        toast.error('Something went wrong enabling Facebook comments, please try again later.');
                      }
                    } catch (e) {
                      console.error('Error enabling Facebook comments:', e);
                      toast.error('Something went wrong enabling Facebook comments, please try again later.');
                    }
                  }
                }}
                enablingComments={enablingComments}
                hideDescription
              />
            </Box>
          ) : (
            <HStack alignItems="center" px="1rem" pt="0.5rem" spacing="0.5rem">
              <Checkbox isChecked colorScheme="primary" onChange={() => setShowDisableCommentsAlert(true)}>
                JComments Enabled
              </Checkbox>
              <Box bg={commentStatusColorDict[fbCommentsSession!.status]} size="0.75rem" borderRadius="full" />
            </HStack>
          )}
          {/* Show Summary Link */}
          <ThemeProvider theme={theme}>
            <Stack mt="16px" onClick={() => push(`/${query.shopSlug}/shows/${query.showSlug}/summary?uid=${query.uid}`)}>
              <Divider />
              <Stack direction="row" p="16px 16px" justifyContent="space-between">
                <Stack direction="row" gap="16px" color={colorTokens.iconDefault}>
                  <MoneyIcon />
                  <MUIParagraph fontWeight="bold" size="md">Show Summary</MUIParagraph>
                </Stack>
                <ChevronRightIcon />
              </Stack>
            </Stack>
          </ThemeProvider>
        </VStack>
        <Box flex="1" maxWidth={{ base: "100%", md: "430px" }} margin="0 auto" width="100%">
          {content}</Box>
        <SearchProductsButton position="fixed" bottom="4.5rem" left="1rem" zIndex={10} onPress={() => setSearch(true)} />
        <JCommentsErrorAlert
          isOpen={commentsError}
          message={commentsErrorMessage}
          onClose={() => {
            setCommentsError(false);
            setCommentsErrorMessage(null);
          }}
        />
        <TotalEarned total={show?.totalSales?.amount} position="fixed" bottom="4.5rem" right="1rem" zIndex={10} />
        {show && (
          <>
            <SelectVariantSheet
              isOpen={search}
              onClose={() => setSearch(false)}
              shopId={show.shopId}
              onSelect={async (variantId) => {
                await addVariant(variantId);
                toast('Product added!', { type: 'success', autoClose: 2000 });
              }}
              setSelectMultipleVariants={setSelectMultipleVariants}
              selectMultipleVariants={selectMultipleVariants}
              selectedVariants={selectedVariants}
            />
          </>
        )}
        <DisableJCommentsAlert
          isOpen={showDisableCommentsAlert}
          onDisable={async () => {
            await disableFbComments({ sessionId: fbCommentsSession!.id });
            setShowDisableCommentsAlert(false);
          }}
          loading={disablingComments}
          onClose={() => setShowDisableCommentsAlert(false)}
        />
      </Flex>
    </>
  );
};

ShowSlug.layout = (props) => <ShopAdminLayout lockBodyScroll {...props} />;

export default ShowSlug;

export const getServerSideProps = withShopAdminLayout({
  queries: [showBySlugQuery, fbCommentsSessionByShowSlugQuery]
});