// declare global {
//   interface Window {
//     MSStream?: any;
//   }
// }

import React, { FC, useEffect, useState } from 'react';
import { Body2, Box, BoxProps, Flex, HStack, Overline, Paragraph, Spinner } from '@jatango/design';
import { CartItemFragment, FeaturedShowCardFragment, ShowCardFragment, ShowFragment } from '@/api';
import FeaturedProductCard from '@/components/shows/FeaturedProductCard';
import PreviousProductCard from '@/components/shows/PreviousProductCard';
import { CellMeasurer, CellMeasurerCache, InfiniteLoader, List } from 'react-virtualized';

type ShowCardRow = FeaturedCardRow | PreviousCardRow | PreviousTitleRow | TitleRow | LoadingRow;

type FeaturedCardRow = {
  type: 'featured';
  card: ShowCardFragment;
};

type PreviousCardRow = {
  type: 'previous';
  card: ShowCardFragment;
};

type PreviousTitleRow = {
  type: 'previousTitle';
};

type TitleRow = {
  type: 'title';
};

type LoadingRow = {
  type: 'loading';
};

type CardRow = FeaturedCardRow | PreviousCardRow | PreviousTitleRow | TitleRow | LoadingRow;

const REM = 16;
const TITLE_SIZE = 3 * REM;
const PREVIOUS_TITLE_SIZE = 2 * REM;
const PREVIOUS_SIZE = 8 * REM;
const LOADING_SIZE = 6 * REM;

export type CardListType = 'seller' | 'customer';

export type CardListProps = BoxProps & {
  cards?: ShowCardFragment[];
  isLive?: boolean;
  cartItems?: CartItemFragment[];
  featuredCard?: FeaturedShowCardFragment;
  show?: ShowFragment | null;
  shopSlug?: string;
  fetchMoreCards?: () => Promise<any>;
  hasMoreCards?: boolean;
  fetchingMoreCards?: boolean;
  type?: CardListType;
  isGuest?: boolean;
  updatingQuantityIds?: string[];
  onAddToCart?: (variant: ShowCardFragment, quantity: number) => void;
  addingToCartIds?: string[];
  onChangeQuantity?: (card: ShowCardFragment, cartItem: CartItemFragment, quantity: number) => void;
  onOpenCard?: (card: ShowCardFragment) => void;
  showNumbers?: boolean;
};

const cache = new CellMeasurerCache({
  defaultHeight: PREVIOUS_SIZE,
  fixedWidth: true
});

const ShowCardList: FC<CardListProps> = ({
  show,
  shopSlug,
  isLive,
  featuredCard,
  cards = [],
  cartItems = [],
  updatingQuantityIds = [],
  hasMoreCards,
  fetchingMoreCards,
  fetchMoreCards,
  type = 'customer',
  isGuest,
  onAddToCart,
  addingToCartIds,
  onChangeQuantity,
  onOpenCard,
  showNumbers,
  ...props
}) => {
  const [screenPadding, setScreenPadding] = useState(0);
  // Convert cards to rows

  const uniqueCards = Array.from(new Set(cards.map((card) => card.id)))
  .map((id) => cards.find((card) => card.id === id))
  .filter((card) => card?.id !== featuredCard?.id)
  .sort((a, b) => (b?.number || 0) - (a?.number || 0));



  const rows: ShowCardRow[] = [];
  if (featuredCard) {
    rows.push({ type: 'featured', card: featuredCard });
  }

  
  rows.push(...uniqueCards.map((card) => ({ 
  type: 'previous', 
  card 
} as PreviousCardRow)));



  // Insert title rows
  if (type !== 'seller') rows.splice(0, 0, { type: 'title' });
  if (cards.length > 1) rows.splice(type !== 'seller' ? 2 : 1, 0, { type: 'previousTitle' });
  if (hasMoreCards || fetchingMoreCards) rows.splice(rows.length, 0, { type: 'loading' });

  useEffect(() => {
    cache.clear(0, 0);
  }, [featuredCard]);

  useEffect(() => {
    function updatePadding() {
      //We'll have to do it this way going forward
      // const isIPhone = /iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
      // const isSplitScreen = window.innerWidth < window.screen.width;
      const isiPhone = /iPhone/i.test(navigator.userAgent);
      const isFB = /FBAV/i.test(navigator.userAgent);
      if (isiPhone && isFB) {
        setScreenPadding(window.innerHeight / 2);
      } else {
        setScreenPadding(70);
      }
    }

    updatePadding();
    window.addEventListener('resize', updatePadding);

    return () => {
      window.removeEventListener('resize', updatePadding);
    };
  }, []);

  return (
    <InfiniteLoader
      isRowLoaded={({ index }) => rows[index].type !== 'loading'}
      loadMoreRows={async () => {
        await fetchMoreCards?.();
      }}
      rowCount={rows.length}
      minimumBatchSize={1}
    >
      {({ onRowsRendered, registerChild }) => (
        <List
          // id="showCardList"
          style={{ paddingBottom: screenPadding }}
          ref={registerChild}
          {...(props as any)}
          rowCount={rows.length}
          deferredMeasurementCache={cache}
          rowHeight={cache.rowHeight}
          onRowsRendered={onRowsRendered}
          rowRenderer={({ index, key, style, parent }) => {
            const row = rows[index];
            let content: any;
            let cartItem: CartItemFragment | undefined;

            // Render row based on type
            switch (row.type) {
              case 'title':
                content = (
                  <HStack height={`${TITLE_SIZE}px`} px="1rem" alignItems="center">
                    <Paragraph bold flex="1">
                      {show?.name}
                    </Paragraph>
                    {isLive && (
                      <HStack spacing="0.25rem" alignItems="center">
                        <Box borderRadius="full" size="0.5rem" bg="red.500" />
                        <Body2 bold color="red.500">
                          Live
                        </Body2>
                      </HStack>
                    )}
                  </HStack>
                );
                break;
              case 'previousTitle':
                content = (
                  <Flex height={`${PREVIOUS_TITLE_SIZE}px`} alignItems="flex-end">
                    <Overline px="1rem" variant="sm" color="gray.700">
                      Previously Shown
                    </Overline>
                  </Flex>
                );
                break;
              case 'featured':
                cartItem = cartItems.find((cartItem) => cartItem.variantId === row.card.variantId);
                content = (
                  <FeaturedProductCard
                    my={type === 'seller' ? '0.5rem' : 0}
                    card={featuredCard!}
                    type={type}
                    isGuest={isGuest}
                    shopSlug={shopSlug}
                    showId={show!.id}
                    disableAddToCart={Boolean(addingToCartIds?.length)}
                    addingToCart={addingToCartIds?.includes(row.card.id) || updatingQuantityIds?.includes(row.card.id)}
                    onAddToCart={() => onAddToCart?.(row.card, 1)}
                    cartItem={cartItem}
                    onChangeQuantity={(quantity) => onChangeQuantity?.(row.card, cartItem!, quantity)}
                    onClick={() => onOpenCard?.(row.card)}
                    number={showNumbers ? row.card.number : undefined}
                  />
                );
                break;
              case 'previous':
                content = (
                  <Box px="0.5rem" height={`${PREVIOUS_SIZE}px`}>
                    <PreviousProductCard
                      variant={row.card.variant!}
                      type={type}
                      isGuest={isGuest}
                      shopSlug={shopSlug}
                      showId={show!.id}
                      onOpen={() => onOpenCard?.(row.card)}
                      number={showNumbers ? row.card.number : undefined}
                    />
                  </Box>
                );
                break;
              case 'loading':
                content = (
                  <Flex height={`${LOADING_SIZE}px`} alignItems="center" justifyContent="center">
                    <Spinner size="3rem" colorScheme="primary" />
                  </Flex>
                );
                break;
            }

            return (
              <CellMeasurer key={key} cache={cache} columnIndex={0} parent={parent} rowIndex={index}>
                {({ registerChild }) => (
                  <Box ref={registerChild} style={style}>
                    {content}
                  </Box>
                )}
              </CellMeasurer>
            );
          }}
        />
      )}
    </InfiniteLoader>
  );
};

export default ShowCardList;
