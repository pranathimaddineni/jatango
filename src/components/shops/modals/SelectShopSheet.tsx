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
import { ShopFragment, useFilterShops } from '@/api';
import { AutoSizer } from 'react-virtualized';
import SearchBar from '@/components/products/SearchBar';
import ShopList from '@/components/shops/ShopList';

export type SelectShopSheetProps = BottomSheetProps & {
  shopId?: string;
  onSelect?: (shop: ShopFragment) => void;
};

const SelectShopSheet: FC<SelectShopSheetProps> = ({ shopId, onSelect, isOpen, onClose, ...props }) => {
  const searchBarRef = useRef<HTMLInputElement>(null);
  const {
    loading,
    shops,
    hasMoreShops,
    fetchingMoreShops,
    fetchMoreShops,
    searching,
    searchQuery,
    setSearchQuery,
    search
  } = useFilterShops({
    disableQueryParam: true
  });

  useEffect(() => {
    if (isOpen) {
      searchBarRef.current?.focus();
    }
  }, [isOpen, searchBarRef]);

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} {...props}>
      <BottomSheetOverlay />
      <BottomSheetContent height="100%" maxHeight="calc(100vh - 0.5rem)" autoFocus={false}>
        <BottomSheetHeader>
          <BottomSheetCloseButton>
            <Close />
          </BottomSheetCloseButton>
          <BottomSheetTitle>Select a shop</BottomSheetTitle>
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
              placeholder="Search shops"
            />
          </Box>
          <Box flex="1" width="100%">
            <AutoSizer>
              {({ height, width }) => (
                <ShopList
                  height={height}
                  width={width}
                  loading={loading}
                  shops={shops.filter((s) => s.id !== shopId)}
                  hasMoreShops={hasMoreShops}
                  fetchingMoreShops={fetchingMoreShops}
                  fetchMoreShops={fetchMoreShops}
                  onSelectShop={(shop) => {
                    onSelect?.(shop);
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

export default SelectShopSheet;
