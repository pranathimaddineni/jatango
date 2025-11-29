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
  Box,
  Center,
  Spinner,
  VStack,
  Button,
  Checkbox
} from '@jatango/design';
import { Product, useProduct } from '@/api';
import React, { FC, useEffect, useRef, useState } from 'react';
import { useFilterShopProducts, validateBarcode } from '@/lib';
import { Close, MoreHorizontal, Check } from '@jatango/icons';
import SearchBar from '@/components/products/SearchBar';
import { AutoSizer } from 'react-virtualized';
import ProductList from '@/components/products/ProductList';
import ProductOptionsSelect from '@/components/products/ProductOptionsSelect';

export type SelectProductSheetProps = BottomSheetProps & {
  shopId: string;
  onSelect?: (variantId: string) => void | Promise<void>;
  selectMultipleVariants: boolean;
  setSelectMultipleVariants: React.Dispatch<React.SetStateAction<boolean>>;
  selectedVariants?: string[];
};

const SelectVariantSheet: FC<SelectProductSheetProps> = ({
  shopId,
  onSelect,
  isOpen,
  onClose,
  selectMultipleVariants,
  setSelectMultipleVariants,
  selectedVariants = [], 
  ...props
}) => {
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
  const [productId, setProductId] = useState<string | null>(null);
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);
  const { product } = useProduct(productId!, { skip: !Boolean(productId) });

  useEffect(() => {
    if (isOpen) {
      searchBarRef.current?.focus();
    }
  }, [isOpen, searchBarRef]);

  useEffect(() => {
    if (products.length === 1 && productId === null && validateBarcode(searchQuery)) {
      setProductId(products[0].id);
    }
  }, [products]);

  useEffect(() => {
    if (product?.variants?.nodes?.length) {
      setSelectedVariantId(product!.defaultVariantId!);
      const barcodeVariant = product?.variants?.nodes?.find((v) => v!.inventoryItem!.barcode === searchQuery);
      if (barcodeVariant) {
        setSearchQuery('');
        setProductId(null);
        setSelectedVariantId(null);
        onSelect?.(barcodeVariant.id);
      } else if (product?.variants?.nodes?.length === 1) {
        const defaultVariantId = product!.defaultVariantId!;
        setSearchQuery('');
        setProductId(null);
        setSelectedVariantId(null);
        onSelect?.(defaultVariantId);
      }
    }
  }, [product]);

  return (
    <>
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
              <Box py="0.5rem" height="1rem">
                <Checkbox isChecked={selectMultipleVariants} onChange={setSelectMultipleVariants} colorScheme="primary">
                  Select multiple products
                </Checkbox>
              </Box>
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
                    const variantId = product.defaultVariantId;
                    if (variantId) {
                      setSelectedVariantId(variantId);
                      onSelect?.(variantId);
                    }
                  }}
                  
                  selectedVariants={selectedVariants}
                />
                
                
                )}
              </AutoSizer>
            </Box>
          </BottomSheetBody>
        </BottomSheetContent>
      </BottomSheet>
      <BottomSheet isOpen={Boolean(isOpen && productId)} onClose={() => setProductId(null)} {...props}>
        <BottomSheetOverlay />
        <BottomSheetContent autoFocus={false}>
          <BottomSheetHeader>
            <BottomSheetCloseButton>
              <Close />
            </BottomSheetCloseButton>
            <BottomSheetTitle>Select variant</BottomSheetTitle>
            <BottomSheetButton>
              <MoreHorizontal />
            </BottomSheetButton>
          </BottomSheetHeader>
          <BottomSheetBody display="flex" flexDirection="column">
            {product && !loading ? (
              <VStack>
                <ProductOptionsSelect
                  product={product}
                  selectedVariantId={selectedVariantId}
                  onSelectVariant={setSelectedVariantId}
                />
                <Button
                  width="100%"
                  colorScheme="primary"
                  variant="solid"
                  buttonSize="lg"
                  isDisabled={!selectedVariantId}
                  onPress={() => {
                    setProductId(null);
                    onSelect?.(selectedVariantId!);
                    setSearchQuery('');
                  }}
                >
                  Add to show
                </Button>
              </VStack>
            ) : (
              <Center>
                <Spinner size="3.5rem" color="primary.500" />
              </Center>
            )}
          </BottomSheetBody>
        </BottomSheetContent>
      </BottomSheet>
    </>
  );
};

export default SelectVariantSheet;