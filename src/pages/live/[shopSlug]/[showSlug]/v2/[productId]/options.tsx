import React, { useEffect, useState } from 'react';
import WizardHeader from '@/componentsV2/headers/WizardHeader';
import { useRouter } from 'next/router';
import { NextParsedUrlQuery } from 'next/dist/server/request-meta';
import { useGetVariant, useProduct } from '../../../../../../api/products/hooks';
import { toGidString } from '../../../../../../api/types/gid';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import VariantOptionsSelector from '../../../../../../componentsV2/products/VariantOptionsSelector';
import {
  CartItem,
  Product,
  useAddVariantToCart,
  useShowBySlug,
  useUpdateCartItem,
  useViewerCartItemsByShopSlug
} from '../../../../../../api';
import { AlertColor, Stack, styled } from '@mui/material';
import { fontWeight, Paragraph } from '../../../../../../theme/text-variants';
import { colors } from '../../../../../../theme/colors';
import QuantityCounter from '../../../../../../componentsV2/inputs/QuantityCounter';
import ContainedButton from '../../../../../../componentsV2/buttons/ContainedButton';
import AddToCart from '@/img/add-to-cart.svg';
import { useAuth } from '../../../../../../lib/hooks/auth';
import { useUser } from '@auth0/nextjs-auth0';
import { colorTokens } from '../../../../../../theme/color-tokens';
import SplitScreenQuantityCounter from '../../../../../../componentsV2/inputs/SplitScreenQuantityCounter';
import LoadingOverlay from '../../../../../../componentsV2/loading/LoadingOverlay';

const theme = createTheme({});

const ProductOptions = () => {
  const { query, push, pathname } = useRouter();
  const { shopSlug, showSlug, productId } = query;
  const { user } = useUser();
  const { isLoggedIn } = useAuth();
  const { product, loading: productLoading } = useProduct(toGidString('Product', query.productId as string));
  const { cartItems } = useViewerCartItemsByShopSlug(query.shopSlug as string, !Boolean(user));
  const productOptions = product?.options?.nodes;
  const { show } = useShowBySlug(query?.shopSlug as string, query.showSlug as string, {
    skip: !Boolean(query.shopSlug && query.showSlug)
  });

  const { data: variantsData, error, loading: variantLoading } = useGetVariant(query.variantId as string);
  const [addVariantToCart, { loading }] = useAddVariantToCart();
  const [updateCartItem] = useUpdateCartItem();

  const [itemDetails, setItemDetails] = useState<{
    item: CartItem | null;
    inCart: boolean;
    quantity: number;
  }>({
    item: null,
    inCart: false,
    quantity: 0
  });
  const [addingToCart, setAddingToCart] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState<{ open: boolean; severity: AlertColor; description: string }>({
    open: false,
    severity: 'success',
    description: ''
  });

  const variantId = variantsData?.variant?.id;
  const variantPrices = variantsData?.variant?.prices;
  const variantReserved = variantsData?.variant?.quantity.reserved ?? 0;
  const variantAvailable = variantsData?.variant?.quantity.available ?? 0;

  let availableColor = colors.green700;

  if (variantAvailable <= 2) {
    availableColor = colors.red500;
  } else if (variantAvailable <= 5) {
    availableColor = colors.orange500;
  }

  const checkIfItemInCart = (variantId: string) => {
    const isInCart = cartItems.find((item) => item.variantId === variantId);
    setItemDetails((prev: any) => {
      return {
        ...prev,
        item: isInCart,
        inCart: Boolean(isInCart),
        quantity: isInCart?.quantity!
      };
    });
  };

  useEffect(() => {
    checkIfItemInCart(variantId as string);
  }, [variantsData]);

  const handleAddToCart = async (e: Event, variantId: string) => {
    e?.preventDefault();
    e?.stopPropagation();

    setAddingToCart(true);

    const { cartItem, errors } = await addVariantToCart({
      variantId: variantId,
      showId: show?.id ? toGidString('Show', show?.id as string) : undefined,
      quantity: 1
    });

    if (!errors || cartItem) {
      push(
        {
          pathname: pathname,
          query: query
        },
        undefined,
        { shallow: true }
      );
      setOpenSnackbar({
        open: true,
        severity: 'success',
        description: 'Item added to Cart!'
      });
      return cartItem;
    }

    if (errors) {
      setAddingToCart(false);
      setOpenSnackbar({
        open: true,
        severity: 'error',
        description: 'Something went wrong. Please try again'
      });
      return errors;
    }
  };

  const onQuantityChange = async (quantity: number) => {
    // if (shortGuid) {
    //   const { cartItem, errors } = await updateCartItem({
    //     cartItemId: shortGuid,
    //     // cartItemId: query.variantId as string,
    //     quantity: quantity
    //   });
    // }

    const { cartItem, errors } = await updateCartItem({
      cartItemId: itemDetails.item?.id!,
      quantity: quantity
    });

    if (errors) {
      console.warn(errors);
      return errors;
    } else {
      setItemDetails((prev: any) => {
        return {
          ...prev,
          quantity: cartItem?.quantity
        };
      });

      return cartItem;
    }
  };

  const onChange = (quantity: number) => {
    onQuantityChange(quantity);
  };

  return (
    <ThemeProvider theme={theme}>
      <LoadingOverlay isSplitScreen open={productLoading || variantLoading} loadingText="Loading Product Info..." />
      <WizardHeader
        onBack={() => {
          const params = window.location.href.split('?')[1];
          push(`/live/${shopSlug}/${showSlug}/v2/${productId}?${params}`);
        }}
        title="Product Details"
      />
      <Stack p="0px 16px">
        <Stack gap="16px">
          <VariantOptionsSelector product={product as Product} productOptions={productOptions} />
          {/* Price, Left, Sold and Add To Cart */}
          <Stack direction="row" justifyContent="space-between">
            <Stack direction="row" justifyContent="space-between">
              <Stack justifyContent="space-between">
                <Paragraph size="xl" fontWeight={'bold' as fontWeight}>
                  ${variantPrices?.price}
                </Paragraph>
                <Paragraph size="xs" fontWeight="bold" color={availableColor}>
                  {variantAvailable !== 0 ? `${variantAvailable} Left` : 'Out of stock'}
                </Paragraph>
                <Paragraph size="xs" fontWeight="bold" color={colorTokens.textPrimary}>
                  {variantReserved!} Sold
                </Paragraph>
              </Stack>
            </Stack>
            <Stack>
              {itemDetails.inCart ? (
                <Stack width="156px">
                  <SplitScreenQuantityCounter
                    initialQuantity={itemDetails.quantity}
                    maxQuantity={variantAvailable}
                    itemId={itemDetails.item?.id!}
                  />
                </Stack>
              ) : (
                <ContainedButton
                  disabled={!isLoggedIn || loading}
                  size="medium"
                  startIcon={<AddToCartIcon />}
                  onClick={async (e) => {
                    handleAddToCart(e, variantId as string);
                  }}
                  loading={loading}
                >
                  {isLoggedIn ? 'Add to Cart' : 'Log In'}
                </ContainedButton>
              )}
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </ThemeProvider>
  );
};

export default ProductOptions;

const AddToCartIcon = styled(AddToCart)(() => ({
  height: '20px',
  width: '20px'
}));
