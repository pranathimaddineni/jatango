import React, { FC, useEffect, useState } from 'react';
import { Box, Flex, Spinner } from '@jatango/design';
import { ShopOrderFragment } from '@/api';
import { InfiniteLoader, List } from 'react-virtualized';
import { ListProps } from 'react-virtualized/dist/es/List';
import ShopOrderItem from '@/components/orders/ShopOrderItem';

type ShopOrderRow = {
  type: 'shopOrder';
  shopOrder: ShopOrderFragment;
};

type LoadingRow = {
  type: 'loading';
};

type ShopOrderListRow = ShopOrderRow | LoadingRow;

const REM = 16;
const SHOP_ORDER_SIZE = 6.5 * REM;
const LOADING_SIZE = 7 * REM;

export type ShopOrderListProps = Omit<ListProps, 'rowHeight' | 'rowCount' | 'rowRenderer'> & {
  loading?: boolean;
  shopOrders?: any[];
  fetchMoreShopOrders?: () => Promise<any>;
  hasMoreShopOrders?: boolean;
  fetchingMoreShopOrders?: boolean;
  onOpen?: (show: ShopOrderFragment) => void;
};

const ShopOrderList: FC<ShopOrderListProps> = ({
  loading,
  shopOrders = [],
  fetchMoreShopOrders,
  hasMoreShopOrders,
  fetchingMoreShopOrders,
  onOpen,
  ...props
}) => {
  const [screenPadding, setScreenPadding] = useState(0);
  // Convert shows to rows
  const rows: ShopOrderListRow[] = shopOrders.map((shopOrder) => ({
    type: 'shopOrder',
    shopOrder
  }));
  if (hasMoreShopOrders || fetchingMoreShopOrders) rows.splice(rows.length, 0, { type: 'loading' });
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
        await fetchMoreShopOrders?.();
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
            return SHOP_ORDER_SIZE;
          }}
          onRowsRendered={onRowsRendered}
          rowRenderer={({ index, key, style }) => {
            const row = rows[index];
            let content;

            if (row.type === 'shopOrder') {
              content = (
                <Box height={`${SHOP_ORDER_SIZE}px`} px="0.5rem" py="0.25rem">
                  <ShopOrderItem shopOrder={row.shopOrder} onClick={() => onOpen?.(row.shopOrder)} />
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

export default ShopOrderList;
