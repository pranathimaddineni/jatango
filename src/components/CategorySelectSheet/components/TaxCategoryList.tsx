import React, { FC, useEffect, useState } from 'react';
import { Box, Flex, Overline, Spinner } from '@jatango/design';
import { TaxCategoryFragment } from '@/api';
import { InfiniteLoader, List } from 'react-virtualized';
import { ListProps } from 'react-virtualized/dist/es/List';
import TaxCategoryMenuItem from '@/components/TaxCategorySelectSheet/components/TaxCategoryMenuItem';

type TaxCategoryRow = {
  type: 'taxCategory';
  taxCategory: TaxCategoryFragment;
};

type GroupLabelRow = {
  type: 'groupLabel';
  label: string;
};

type LoadingRow = {
  type: 'loading';
};

type TaxCategoryListRow = TaxCategoryRow | GroupLabelRow | LoadingRow;

const REM = 16;
const TAX_CATEGORY_SIZE = 3 * REM;
const GROUP_LABEL_SIZE = 3 * REM;
const LOADING_SIZE = 5 * REM;

export type TaxCategoryListProps = Omit<ListProps, 'rowHeight' | 'rowCount' | 'rowRenderer'> & {
  loading?: boolean;
  taxCategories?: TaxCategoryFragment[];
  recommendedTaxCategories?: TaxCategoryFragment[];
  fetchMoreTaxCategories?: () => Promise<any>;
  hasMoreTaxCategories?: boolean;
  fetchingMoreTaxCategories?: boolean;
  selectedTaxCategoryId?: string | null;
  onSelectTaxCategory?: (taxCategory: TaxCategoryFragment) => void | Promise<void>;
};

const TaxCategoryList: FC<TaxCategoryListProps> = ({
  loading,
  taxCategories = [],
  recommendedTaxCategories = [],
  fetchMoreTaxCategories,
  hasMoreTaxCategories,
  fetchingMoreTaxCategories,
  selectedTaxCategoryId,
  onSelectTaxCategory,
  ...props
}) => {
  const [screenPadding, setScreenPadding] = useState(0);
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
  const listTaxCategories = recommendedTaxCategories!.concat(
    taxCategories!
      .filter((taxCategory) => !recommendedTaxCategories!.find((r) => r.id == taxCategory.id))
      .sort((c1, _) => (c1.id === selectedTaxCategoryId ? -1 : 1))
  );

  // Convert products to rows
  const rows: TaxCategoryListRow[] = listTaxCategories.map((taxCategory) => ({
    type: 'taxCategory',
    taxCategory
  }));

  if (recommendedTaxCategories?.length) rows.splice(0, 0, { type: 'groupLabel', label: 'Recommended' });
  rows.splice((recommendedTaxCategories?.length ?? 0) + 1, 0, { type: 'groupLabel', label: 'Exemption categories' });

  if (hasMoreTaxCategories || fetchingMoreTaxCategories) rows.splice(rows.length, 0, { type: 'loading' });

  return (
    <InfiniteLoader
      isRowLoaded={({ index }) => rows[index].type !== 'loading'}
      loadMoreRows={async () => {
        await fetchMoreTaxCategories?.();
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
            if (rows[index].type === 'groupLabel') return GROUP_LABEL_SIZE;
            return TAX_CATEGORY_SIZE;
          }}
          onRowsRendered={onRowsRendered}
          rowRenderer={({ index, key, style }) => {
            const row = rows[index];
            let content;

            if (row.type === 'taxCategory') {
              content = (
                <Box height={`${TAX_CATEGORY_SIZE}px`}>
                  <TaxCategoryMenuItem
                    onClick={() => onSelectTaxCategory?.(row.taxCategory)}
                    isSelected={selectedTaxCategoryId === row.taxCategory.id}
                  >
                    {row.taxCategory.name}
                  </TaxCategoryMenuItem>
                </Box>
              );
            } else if (row.type === 'groupLabel') {
              content = (
                <Flex height={`${GROUP_LABEL_SIZE}px`} alignItems="center" px="1rem">
                  <Overline color="gray.700" variant="sm">
                    {row.label}
                  </Overline>
                </Flex>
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

export default TaxCategoryList;
