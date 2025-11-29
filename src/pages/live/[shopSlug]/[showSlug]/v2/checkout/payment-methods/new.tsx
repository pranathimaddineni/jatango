import React, { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import { useRouter } from 'next/router';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import { Paragraph } from '@/theme/text-variants';
import { colorTokens } from '@/theme/color-tokens';
import IconButton from '@/componentsV2/buttons/IconButtons/IconButton';
import NewCreditCardForm from '@/componentsV2/forms/NewCreditCardForm';
import { useCheckout, useUpdateCheckout } from '@/api';
import LoadingOverlay from '@/componentsV2/loading/LoadingOverlay';
import { useSplitScreen } from '../../../../../../../lib';

const theme = createTheme({});

const NewCreditCard = () => {
  const [backButtonClicked, setBackButtonClicked] = useState(false);

  const { push, query } = useRouter();
  const { checkout, loading: loadingInitialCheckoutInfo } = useCheckout(query.id as string);
  const [updateCheckout, { checkout: updatedCheckout, loading: updatingCheckout, errors: updateCheckoutErrors }] =
    useUpdateCheckout();
  const isSplitScreen = useSplitScreen();

  const onAddNewCreditCard = async (paymentMethodId: string) => {
    await updateCheckout({
      checkoutId: checkout?.id!,
      customerPaymentMethodId: paymentMethodId
    });

    if (!updateCheckoutErrors) {
      push(`/live/${query.shopSlug}/${query.showSlug}/v2/checkout?id=${query.id}&updated=payment`);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <LoadingOverlay
        isSplitScreen={isSplitScreen}
        open={updatingCheckout || loadingInitialCheckoutInfo}
        loadingText={loadingInitialCheckoutInfo ? 'Loading Checkout...' : 'Updating payment method...'}
      />
      <Header>
        <Grid container alignItems="center" justifyContent="center">
          <Grid item xs={3}>
            <IconButton
              loading={backButtonClicked}
              size="medium"
              onClick={async () => {
                setBackButtonClicked(true);
                push(`/live/${query.shopSlug}/${query.showSlug}/v2/checkout/payment-methods?id=${query.id}`);
              }}
            >
              <Stack direction="row" gap="4px">
                <BackIcon />
                <Paragraph size="md" fontWeight="bold" fontFamily="Poppins" color={colorTokens.textPrimary}>
                  Back
                </Paragraph>
              </Stack>
            </IconButton>
          </Grid>
          <Grid item xs={6} textAlign="center">
            <Paragraph size="md" fontWeight="bold">
              New Credit Card
            </Paragraph>
          </Grid>
          <Grid item xs={3}></Grid>
        </Grid>
      </Header>
      <Box p="8px 16px">
        {/* {
          checkout?.customerId && (
            <NewShippingAddressForm onCreateNewAddress={onCreateNewAddress} customerId={checkout!.customerId as string}/>
          )
        } */}
        <NewCreditCardForm customerId={checkout?.customerId as string} onAddNewCreditCard={onAddNewCreditCard} />
      </Box>
    </ThemeProvider>
  );
};

export default NewCreditCard;

const Header = styled(Stack)(() => ({
  flexDirection: 'row',
  alignItems: 'center',
  top: '0',
  left: '0',
  width: '100%'
}));

const BackIcon = styled(ArrowBackRoundedIcon)(() => ({
  fill: colorTokens.iconPrimary
}));
