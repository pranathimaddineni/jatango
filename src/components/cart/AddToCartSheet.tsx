import {
  BottomSheet,
  BottomSheetBody,
  BottomSheetCloseButton,
  BottomSheetContent,
  BottomSheetHeader,
  BottomSheetOverlay,
  BottomSheetProps,
  BottomSheetTitle,
  Center,
  Spinner
} from '@jatango/design';
import { CartItemFragment, useProduct, VariantDetailsFragment } from '@/api';
import React, { FC, useState, useEffect } from 'react';
import { Close } from '@jatango/icons';
import ProductAddToCart from '@/components/products/ProductAddToCart';
import { useAuth } from '@/lib';

export type AddToCartSheetProps = BottomSheetProps & {
  variant: VariantDetailsFragment;
  cartItem?: CartItemFragment;
  isGuest?: boolean;
  shopSlug?: string;
  showId?: string;
};

const AddToCartSheet: FC<AddToCartSheetProps> = ({
  variant,
  cartItem,
  showId,
  shopSlug,
  isGuest,
  isOpen,
  onClose,
  ...props
}) => {
  const [screenPadding, setScreenPadding] = useState(0);
  const { login } = useAuth();
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(variant.id);
  const { product, loading } = useProduct(variant.productId);

  useEffect(() => {
    function updatePadding() {
      const baseFontSize = 16;
      let paddingValue = 7 * baseFontSize;
      const isiPhone = /iPhone/i.test(navigator.userAgent);
      const isFB = /FBAV/i.test(navigator.userAgent);
      if (isiPhone && isFB) {
        const remValue = (window.innerHeight / 32) * 15;
        paddingValue += remValue;
      }
      setScreenPadding(paddingValue);
    }

    updatePadding();
    window.addEventListener('resize', updatePadding);

    return () => {
      window.removeEventListener('resize', updatePadding);
    };
  }, []);

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} {...props}>
      <BottomSheetOverlay />
      <BottomSheetContent autoFocus={false}>
        <BottomSheetHeader mr="3rem">
          <BottomSheetCloseButton>
            <Close />
          </BottomSheetCloseButton>
          <BottomSheetTitle>Add to cart</BottomSheetTitle>
        </BottomSheetHeader>
        <BottomSheetBody display="flex" flexDirection="column" px="1rem" pb={screenPadding}>
          {product && !loading ? (
            <ProductAddToCart
              width="100%"
              product={product!}
              login={login}
              shopSlug={shopSlug}
              showId={showId}
              isGuest={isGuest}
              defaultVariantId={variant.id}
              selectedVariantId={selectedVariantId}
              onSelectVariant={setSelectedVariantId}
              onAddToCart={onClose}
            />
          ) : (
            <Center>
              <Spinner size="3.5rem" color="primary.500" />
            </Center>
          )}
        </BottomSheetBody>
      </BottomSheetContent>
    </BottomSheet>
  );
};

export default AddToCartSheet;
