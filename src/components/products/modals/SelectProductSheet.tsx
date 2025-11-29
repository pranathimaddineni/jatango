import React, { FC, useEffect, useRef } from 'react';
import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetButton,
  BottomSheetCloseButton,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetOverlay,
  BottomSheetProps,
  BottomSheetTitle,
  Box
} from '@jatango/design';
import { Close, MoreHorizontal } from '@jatango/icons';
import ProductList from '@/components/products/ProductList';
import { useFilterShopProducts } from '@/lib';
import { ProductFragment } from '@/api';
import { AutoSizer } from 'react-virtualized';
import SearchBar from '@/components/products/SearchBar';

export type SelectProductSheetProps = BottomSheetProps & {
  shopId: string;
  onSelect?: (product: ProductFragment) => void;
};

const SelectProductSheet: FC<SelectProductSheetProps> = ({ shopId, onSelect, isOpen, onClose, ...props }) => {
  const searchBarRef = useRef<HTMLInputElement>(null);
  const {
    loading,
    products,
    hasMoreProducts,
    fetchingMoreProducts,
    fetchMoreProducts,
    searching,
    searchQuery,
    setSearchQuery,
    search
  } = useFilterShopProducts(shopId, {
    disableQueryParam: true
  });

  useEffect(() => {
    if (isOpen) {
      searchBarRef.current?.focus();
    }
  }, [isOpen, searchBarRef]);

  // useEffect(() => {
  //   // Auto-select the first product if it is the only barcode result
  //   if (searchQuery && products.length === 1) {
  //     if (validateBarcode(searchQuery)) {
  //       setSearchQuery('');
  //       onSelect?.(products[0]);
  //     }
  //   }
  // }, [searchQuery, products]);

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} {...props}>
      <BottomSheetOverlay />
      <BottomSheetContent height="100%" maxHeight="calc(100vh - 0.5rem)" autoFocus={false}>
        <BottomSheetHeader>
          <BottomSheetCloseButton>
            <Close />
          </BottomSheetCloseButton>
          <BottomSheetTitle>Select a product</BottomSheetTitle>
          <BottomSheetButton>
            <MoreHorizontal />
          </BottomSheetButton>
        </BottomSheetHeader>
        <BottomSheetBody display="flex" flexDirection="column" px="0" py="0" bg="gray.100">
          <Box p="0.5rem" bg="white" boxShadow="md">
            <SearchBar
              ref={searchBarRef}
              loading={searching}
              isDisabled={loading}
              value={searchQuery}
              onChange={setSearchQuery}
              onSearch={search}
              placeholder="Search products"
            />
          </Box>
          <Box flex="1" width="100%">
            <AutoSizer>
              {({ height, width }) => (
                <ProductList
                  height={height}
                  width={width}
                  loading={loading}
                  products={products}
                  hasMoreProducts={hasMoreProducts}
                  fetchingMoreProducts={fetchingMoreProducts}
                  fetchMoreProducts={fetchMoreProducts}
                  onSelectProduct={(product) => {
                    onSelect?.(product);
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

export default SelectProductSheet;
