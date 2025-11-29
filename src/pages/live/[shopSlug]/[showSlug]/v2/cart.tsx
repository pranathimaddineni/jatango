import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import TextButton from '@/componentsV2/buttons/TextButton';
import { fontWeight, Heading, Overline, Paragraph } from '@/theme/text-variants';
import React, { useState } from 'react';
import { colorTokens } from '@/theme/color-tokens';
import CartItemCards from '@/componentsV2/cards/liveCart/CartItemCards';
import { useRouter } from 'next/router';
import { useCreateCheckoutFromCart, useShowBySlug, useViewerCartItemsByShopSlug } from '@/api';
import useSound from 'use-sound';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';
import { colors } from '@/theme/colors';
import ProgressSpinner from '@/components/ProgressSpinner';
import EmptyCart from '@/img/empty-cart.svg';
import LoadingOverlay from '@/componentsV2/loading/LoadingOverlay';
import CheckoutButton from '@/componentsV2/buttons/CheckoutButton';

const theme = createTheme({});

const Cart = () => {
  const [backButtonClicked, setBackButtonClicked] = useState(false);

  const { query, push, asPath } = useRouter();
  const [playChime] = useSound('/sounds/ding.mp3');
  const [createCheckout] = useCreateCheckoutFromCart();
  const [creatingCheckout, setCreatingCheckout] = useState(false);

  const { show } = useShowBySlug(query.shopSlug as string, query.showSlug as string, {
    onProductQuantityChange(_, previous, next) {
      if (next.available < previous.available) {
        playChime();
      }
    }
  });

  const { cartItems, loading } = useViewerCartItemsByShopSlug(
    show?.shop?.slug || (query.shopSlug as string),
    !Boolean(query.shopSlug),
    true
  );

  const total = cartItems.reduce((prev, cartItem) => {
    return prev + parseFloat(cartItem.variant?.prices?.price ?? '0') * cartItem.quantity;
  }, 0.0);

  const onCheckout = async () => {
    setCreatingCheckout(true);

    const { checkout: createdCheckout, errors } = await createCheckout({
      cartId: cartItems[0].cartId
    });

    if (errors) {
      setCreatingCheckout(false);
      // Add Snackbar error handling
    }

    if (createdCheckout) {
      push(`/live/${query.shopSlug}/${query.showSlug}/v2/checkout?id=${createdCheckout?.id}`);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <LoadingOverlay open={loading} loadingText="Loading..." />
      <Box>
        <Stack direction="row" alignItems="center" justifyContent="space-between" pr="16px">
          <TextButton
            loading={backButtonClicked}
            size="small"
            onClick={() => {
              setBackButtonClicked(true);
              push(`/live/${query.shopSlug}/${query.showSlug}/v2`);
            }}
          >
            <Stack direction="row">
              <ArrowBackOutlinedIcon />
              Back
            </Stack>
          </TextButton>
          <Heading size="md" color={colorTokens.textPrimary}>
            Shopping Cart
          </Heading>
        </Stack>
        <Box p="0 0 0 0">
          {cartItems.length > 0 ? (
            <CartItemCards cards={cartItems} />
          ) : (
            <Stack height="calc(100vh - 64px)" justifyContent="center" alignItems="center" gap="16px">
              <EmptyCart />
              <Heading size="md" color={colorTokens.textPrimary}>
                Empty Cart
              </Heading>
              <Paragraph size="sm" textAlign="center">
                It looks like your cart is empty, get started by adding some items to your cart
              </Paragraph>
            </Stack>
          )}
          {cartItems.length > 0 && (
            <Stack p="4px 16px">
              <Stack direction="row" alignItems="center" justifyContent="space-between" gap="16px">
                <Stack>
                  <Overline size="sm">SUBTOTAL</Overline>
                  <Paragraph size="lg" fontWeight={"bold" as fontWeight}>
                    ${total.toFixed(2)}
                  </Paragraph>
                </Stack>
                <CheckoutButton
                  size="large"
                  variant="contained"
                  disableElevation
                  disableFocusRipple
                  disableRipple
                  disableTouchRipple
                  fullWidth
                  disabled={creatingCheckout || cartItems.length === 0}
                  onClick={onCheckout}
                >
                  <Stack direction="row" columnGap="8px">
                    {creatingCheckout ? (
                      <ProgressSpinner size="24px" color={colors.white} />
                    ) : (
                      <>
                        <ShoppingBagOutlinedIcon />
                        Checkout
                      </>
                    )}
                  </Stack>
                </CheckoutButton>
              </Stack>
            </Stack>
          )}
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default Cart;

const FixedBottomBar = styled(Box)(() => ({
  boxSizing: 'border-box',
  padding: '8px 16px',
  backgroundColor: '#fff',
  width: '100%',

  ['@media (max-height: 408px)']: {
    padding: '0px 16px 4px 16px'
  }
}));
