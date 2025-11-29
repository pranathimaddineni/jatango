import React, { FC } from 'react';
import {
  BottomSheet,
  BottomSheetProps,
  BottomSheetContent,
  BottomSheetOverlay,
  BottomSheetHeader,
  BottomSheetTitle,
  BottomSheetCloseButton,
  Box,
  BottomSheetBody
} from '@jatango/design';
import { Close } from '@jatango/icons';
import { TaxCategoryFragment, useTaxCategoriesByCategory } from '@/api';
import SearchBar from '@/components/products/SearchBar';
import { AutoSizer } from 'react-virtualized';
import { useFilterTaxCategories } from '@/api';
import TaxCategoryList from '@/components/CategorySelectSheet/components/TaxCategoryList';

export type TaxCategorySelectSheet = BottomSheetProps & {
  selectedTaxCategoryId?: string | null;
  categoryId?: string | null;
  onSelectTaxCategory?: (taxCategory: TaxCategoryFragment) => void;
};

export const TaxCategorySelectSheet: FC<TaxCategorySelectSheet> = ({
  onClose,
  isOpen,
  selectedTaxCategoryId,
  categoryId,
  onSelectTaxCategory,
  ...props
}) => {
  const {
    loading,
    taxCategories,
    hasMoreTaxCategories,
    fetchingMoreTaxCategories,
    fetchMoreTaxCategories,
    searching,
    searchQuery,
    setSearchQuery,
    search
  } = useFilterTaxCategories();
  const { taxCategories: recommendedTaxCategories } = useTaxCategoriesByCategory(categoryId!, !Boolean(categoryId));

  return (
    <BottomSheet
      onClose={() => {
        setSearchQuery('');
        onClose?.();
      }}
      isOpen={isOpen}
      isDismissable
      {...props}
    >
      <BottomSheetOverlay />
      <BottomSheetContent height="100%" maxHeight="calc(100vh - 5rem)" autoFocus={false}>
        <BottomSheetHeader>
          <Box size="3rem" />
          <BottomSheetTitle>Select a Tax Category</BottomSheetTitle>
          <BottomSheetCloseButton>
            <Close />
          </BottomSheetCloseButton>
        </BottomSheetHeader>
        <BottomSheetBody display="flex" flexDirection="column" px="0" py="0">
          <Box p="0.5rem" bg="white" boxShadow="md" zIndex={10}>
            <SearchBar
              loading={searching}
              isDisabled={loading}
              value={searchQuery}
              onChange={setSearchQuery}
              onSearch={search}
              placeholder="Search tax categories"
            />
          </Box>
          <Box flex="1" width="100%">
            <AutoSizer>
              {({ height, width }) => (
                <TaxCategoryList
                  height={height}
                  width={width}
                  loading={loading}
                  taxCategories={taxCategories}
                  recommendedTaxCategories={recommendedTaxCategories}
                  hasMoreTaxCategories={hasMoreTaxCategories}
                  fetchingMoreTaxCategories={fetchingMoreTaxCategories}
                  fetchMoreTaxCategories={fetchMoreTaxCategories}
                  selectedTaxCategoryId={selectedTaxCategoryId}
                  onSelectTaxCategory={(taxCategory) => {
                    onClose?.();
                    setSearchQuery('');
                    onSelectTaxCategory?.(taxCategory);
                  }}
                />
              )}
            </AutoSizer>
          </Box>
        </BottomSheetBody>
      </BottomSheetContent>
    </BottomSheet>
  );
};

export default TaxCategorySelectSheet;
