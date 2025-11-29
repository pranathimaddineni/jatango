import React, { FC, useEffect, useState } from 'react';
import { Box, Flex, Spinner } from '@jatango/design';
import { ProductFragment } from '@/api';
import ProductItem from '@/components/products/ProductItem';
import { InfiniteLoader, List } from 'react-virtualized';
import { ListProps } from 'react-virtualized/dist/es/List';

type ProductRow = {
  type: 'product';
  product: ProductFragment;
};

type LoadingRow = {
  type: 'loading';
};

type ProductListRow = ProductRow | LoadingRow;

const REM = 16;
const PRODUCT_SIZE = 6.5 * REM;
const LOADING_SIZE = 7 * REM;

export type ProductListProps = Omit<ListProps, 'rowHeight' | 'rowCount' | 'rowRenderer'> & {
  loading?: boolean;
  products?: ProductFragment[];
  fetchMoreProducts?: () => Promise<any>;
  hasMoreProducts?: boolean;
  fetchingMoreProducts?: boolean;
  onSelectProduct?: (product: ProductFragment) => void | Promise<void>;
  selectedVariants?: string[];
};

const ProductList: FC<ProductListProps> = ({
  loading,
  products = [],
  fetchMoreProducts,
  hasMoreProducts,
  fetchingMoreProducts,
  onSelectProduct,
  ...props
}) => {
  const [screenPadding, setScreenPadding] = useState(0);
  // Convert products to rows
  const rows: ProductListRow[] = products.map((product) => ({
    type: 'product',
    product
  }));
  if (hasMoreProducts || fetchingMoreProducts) rows.splice(rows.length, 0, { type: 'loading' });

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
        await fetchMoreProducts?.();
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
            return PRODUCT_SIZE;
          }}
          onRowsRendered={onRowsRendered}
          rowRenderer={({ index, key, style }) => {
            const row = rows[index];
            let content;

            if (row.type === 'product' && row.product) {
              content = (
                <Box height={`${PRODUCT_SIZE}px`} px="0.5rem" py="0.25rem">
                  <ProductItem
                    product={row.product}
                    selected={props.selectedVariants?.includes(row.product.defaultVariantId ?? '')}
                    onClick={() => onSelectProduct?.(row.product)}
                  />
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

export default ProductList;
