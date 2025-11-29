import React, { FC, useEffect, useState } from 'react';
import { Box, Flex, Spinner } from '@jatango/design';
import { ShopFragment } from '@/api';
import { InfiniteLoader, List } from 'react-virtualized';
import { ListProps } from 'react-virtualized/dist/es/List';
import ShopItem from '@/components/shops/ShopItem';

type ShopRow = {
  type: 'shop';
  shop: ShopFragment;
};

type LoadingRow = {
  type: 'loading';
};

type ShopListRow = ShopRow | LoadingRow;

const REM = 16;
const SHOP_SIZE = 6.5 * REM;
const LOADING_SIZE = 7 * REM;

export type ShopListProps = Omit<ListProps, 'rowHeight' | 'rowCount' | 'rowRenderer'> & {
  loading?: boolean;
  shops?: ShopFragment[];
  fetchMoreShops?: () => Promise<any>;
  hasMoreShops?: boolean;
  fetchingMoreShops?: boolean;
  onSelectShop?: (shop: ShopFragment) => void | Promise<void>;
};

const ShopList: FC<ShopListProps> = ({
  loading,
  shops = [],
  fetchMoreShops,
  hasMoreShops,
  fetchingMoreShops,
  onSelectShop,
  ...props
}) => {
  const [screenPadding, setScreenPadding] = useState(0);
  // Convert products to rows
  const rows: ShopListRow[] = shops.map((shop) => ({
    type: 'shop',
    shop
  }));
  if (hasMoreShops || fetchingMoreShops) rows.splice(rows.length, 0, { type: 'loading' });

  useEffect(() => {
    function updatePadding() {
      const isiPhone = /iPhone/i.test(navigator.userAgent);
      const isFB = /FBAV/i.test(navigator.userAgent);
      if (isiPhone && isFB) {
        const reqHeight = window.innerHeight / 2 + 15;
        setScreenPadding(reqHeight);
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
        await fetchMoreShops?.();
      }}
      rowCount={rows.length}
      minimumBatchSize={1}
    >
      {({ onRowsRendered, registerChild }) => (
        <List
          style={{ paddingBottom: screenPadding }}
          ref={registerChild}
          {...(props as any)}
          rowCount={rows.length}
          rowHeight={({ index }) => {
            if (rows[index].type === 'loading') return LOADING_SIZE;
            return SHOP_SIZE;
          }}
          onRowsRendered={onRowsRendered}
          rowRenderer={({ index, key, style }) => {
            const row = rows[index];
            let content;

            if (row.type === 'shop' && row.shop) {
              content = (
                <Box height={`${SHOP_SIZE}px`} px="0.5rem" py="0.25rem">
                  <ShopItem shop={row.shop} onClick={() => onSelectShop?.(row.shop)} isSelected={false} />
                </Box>
              );
            } else {
              content = (
                <Flex height={`${LOADING_SIZE}px`} alignItems="center" justifyContent="center">
                  <Spinner size="3rem" colorScheme="primary" />
                </Flex>
              );
            }

            return (
              <Box key={key} style={style}>
                {content}
              </Box>
            );
          }}
        />
      )}
    </InfiniteLoader>
  );
};

export default ShopList;
