import Box from '@mui/material/Box';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import React, { useEffect, useState } from 'react';
import TextButton from '@/componentsV2/buttons/TextButton';
import { Heading, Paragraph } from '@/theme/text-variants';
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';
import { colorTokens } from '@/theme/color-tokens';
import ArrowForwardIosRoundedIcon from '@mui/icons-material/ArrowForwardIosRounded';
import { colors } from '@/theme/colors';
import ShippingIcon from '@/img/shipping.svg';
import CreditCardOutlinedIcon from '@mui/icons-material/CreditCardOutlined';
import MoneyIcon from '@/img/money.svg';
import HelpCircle from '@/img/help-circle.svg';
import {
  CardDeclineCode,
  PaymentErrorCode,
  Show,
  useCheckout,
  useCreateOrderFromCheckout,
  useShowBySlug,
  viewerCustomer,
  viewerQuery
} from '@/api';
import { useRouter } from 'next/router';
import { useSearchParams } from 'next/navigation';
import PaymentProcessing from '@/componentsV2/loading/PaymentProcessing';
import { withPageAuthRequired } from '@auth0/nextjs-auth0';
import { withQueries } from '@/ssr';
import { Page, useSplitScreen } from '@/lib';
import { CheckoutPageProps } from '../../../../../checkout/[checkoutId]';
import PlaceOrderButton from '@/componentsV2/buttons/PlaceOrderButton';
import ProgressSpinner from '@/components/ProgressSpinner';
import SnackbarComponent from '@/componentsV2/snackbars/Snackbar';
import LoadingOverlay from '@/componentsV2/loading/LoadingOverlay';

const theme = createTheme({});

const Checkout: Page<CheckoutPageProps> = ({ ipAddress }) => {
  const [placingOrder, setPlacingOrder] = useState(false);
  const [paymentErrorCode, setPaymentErrorCode] = useState<PaymentErrorCode | null>(null);
  const [cardDeclineCode, setCardDeclineCode] = useState<CardDeclineCode | null>(null);
  const [addressOrPaymentUpdated, setAddressOrPaymentUpdated] = useState({
    address: false,
    payment: false,
    localPickup: false,
    message: ''
  });
  const [backButtonClicked, setBackButtonClicked] = useState(false);
  const [sectionClicked, setSectionClicked] = useState({
    shipTo: false,
    payWith: false,
    total: false,
    support: false
  });
  const isSplitScreen = useSplitScreen();

  const { query, push, pathname } = useRouter();
  const { checkout, loading } = useCheckout(query.id as string);
  const { show } = useShowBySlug(query.shopSlug as string, query.showSlug as string);

  const defaultSelectedShippingRate =
    checkout?.checkoutShipments?.edges?.[0]?.node?.selectedCheckoutShippingRate?.shippingMethod?.name;

  const total = checkout?.total.amount;
  const paymentMethod = checkout?.customerPaymentMethod;
  const shipToAddress = checkout?.shippingCustomerAddress?.address;
  const customer = checkout?.shippingCustomerAddress?.address?.name;

  const handleSectionClick = (sectionName: string) => {
    setSectionClicked((prev) => {
      return {
        ...prev,
        [sectionName]: true
      };
    });
  };

  const loadingSpinner = <ProgressSpinner size="18px" />;

  useEffect(() => {
    setAddressOrPaymentUpdated((prev) => {
      return {
        ...prev,
        [query.updated as string]: true,
        message:
          query.updated === 'address'
            ? 'Shipping address updated'
            : query.updated === 'localPickup'
            ? 'Local pickup selected'
            : 'Credit card updated'
      };
    });
  }, [query.updated]);

  if (placingOrder) {
    return <PaymentProcessing isSplitScreen={isSplitScreen}/>;
  }

  return (
    <ThemeProvider theme={theme}>
      <LoadingOverlay open={loading} loadingText="Loading..." />
      <SnackbarComponent
        margin="36px 16px 0px 16px"
        open={addressOrPaymentUpdated.address || addressOrPaymentUpdated.payment || addressOrPaymentUpdated.localPickup || Boolean(paymentErrorCode) || Boolean(cardDeclineCode)}
        autoHideDuration={3000}
        severity={Boolean(paymentErrorCode) || Boolean(cardDeclineCode) ? "error" : "success"}
        onClose={() => {
          setAddressOrPaymentUpdated({
            address: false,
            payment: false,
            localPickup: false,
            message: ''
          });

          setPaymentErrorCode(null);
          setCardDeclineCode(null);

          const updatedQuery = { ...query };
          delete updatedQuery['updated'];

          push(
            {
              pathname: pathname,
              query: updatedQuery
            },
            undefined,
            { shallow: true }
          );
        }}
        description={addressOrPaymentUpdated.message ?? cardDeclineCode ?? paymentErrorCode}
      />
      <Box>
        <Stack direction="row" alignItems="center" justifyContent="space-between" p="0 16px 0 0">
          <TextButton
            size="small"
            loading={backButtonClicked}
            onClick={() => {
              setBackButtonClicked(true);
              push(`/live/${query.shopSlug}/${query.showSlug}/v2/cart`);
            }}
          >
            <Stack direction="row" columnGap="4px">
              <ArrowBackOutlinedIcon />
              Back
            </Stack>
          </TextButton>
          <Heading size="md" color={colorTokens.textPrimary}>
            <Stack direction="row" columnGap="16px">
              Checkout
              {sectionClicked.support ? (
                loadingSpinner
              ) : (
                <HelpCircle
                  onClick={() => {
                    handleSectionClick('support');
                    push(`/live/${query.shopSlug}/${query.showSlug}/v2/checkout/support?id=${query.id}`);
                  }}
                />
              )}
            </Stack>
          </Heading>
        </Stack>
      </Box>
      <Stack>
        <Stack
          direction="row"
          alignItems="center"
          borderBottom={`1px solid ${colorTokens.borderSubtle}`}
          p="0px 16px"
          gap="16px"
          height="56px"
          onClick={() => {
            handleSectionClick('shipTo');
            push(`/live/${query.shopSlug}/${query.showSlug}/v2/checkout/shipping-details?id=${query.id}`);
          }}
        >
          <ShippingIcon />
          <Box width="68px">
            <Paragraph size="md" fontWeight="bold">
              Ship to
            </Paragraph>
          </Box>
          {defaultSelectedShippingRate === 'Local Pickup' ? (
            <Paragraph color={colorTokens.textDefault} size="md">
              Local Pickup
            </Paragraph>
          ) : shipToAddress?.formatted ? (
            <Stack width="179px">
              <Paragraph color={colorTokens.textDefault} size="md">
                {customer}
              </Paragraph>
              <Paragraph
                color={colorTokens.textDefault}
                size="xs"
                textOverflow="ellipsis"
                width="179px"
                noWrap
                overflow="hidden"
              >
                {shipToAddress.formatted}
              </Paragraph>
            </Stack>
          ) : (
            <Paragraph fontStyle="italic" size="md" color={colorTokens.textAlert}>
              Enter shipping details
            </Paragraph>
          )}
          <Box ml="auto">{sectionClicked.shipTo ? loadingSpinner : <ArrowForward />}</Box>
        </Stack>
        <Stack
          direction="row"
          alignItems="center"
          borderBottom={`1px solid ${colorTokens.borderSubtle}`}
          p="0px 16px"
          gap="16px"
          height="56px"
          onClick={() => {
            handleSectionClick('payWith');
            push(`/live/${query.shopSlug}/${query.showSlug}/v2/checkout/payment-methods?id=${query.id}`);
          }}
        >
          <CreditCardIcon />
          <Box width="68px">
            <Paragraph size="md" fontWeight="bold">
              Pay with
            </Paragraph>
          </Box>
          {paymentMethod?.brand ? (
            <Stack direction="row" spacing="4px" width="179px">
              <Paragraph color={colorTokens.textDefault} size="md">
                {paymentMethod.brand}
              </Paragraph>
              <Paragraph color={colorTokens.textDefault} size="md">
                ••••
              </Paragraph>
              <Paragraph color={colorTokens.textDefault} size="md">
                {paymentMethod.last4}
              </Paragraph>
            </Stack>
          ) : (
            <Paragraph fontStyle="italic" size="md" color={colorTokens.textAlert}>
              Enter Payment Details
            </Paragraph>
          )}
          <Box ml="auto">{sectionClicked.payWith ? loadingSpinner : <ArrowForward />}</Box>
        </Stack>
        <Stack
          direction="row"
          alignItems="center"
          borderBottom={`1px solid ${colorTokens.borderSubtle}`}
          p="0px 16px"
          gap="16px"
          height="56px"
          onClick={() => {
            handleSectionClick('total');
            push(`/live/${query.shopSlug}/${query.showSlug}/v2/checkout/summary?id=${query.id}`);
          }}
        >
          <MoneyIcon />
          <Box width="68px">
            <Paragraph size="md" fontWeight="bold">
              Total
            </Paragraph>
          </Box>
          <Stack>
            <Paragraph size="md" color={colors.black}>
              ${total}
            </Paragraph>
            <Paragraph size="xs" color={colors.black}>
              (Includes Tax & Shipping)
            </Paragraph>
          </Stack>
          <Box ml="auto">{sectionClicked.total ? loadingSpinner : <ArrowForward />}</Box>
        </Stack>
        <Stack p="16px">
          <PlaceOrderButton
            disabled={!paymentMethod?.brand || !shipToAddress?.formatted}
            checkout={checkout!}
            show={show as Show}
            setPaymentErrorCode={setPaymentErrorCode}
            setCardDeclineCode={setCardDeclineCode}
            setPlacingOrder={setPlacingOrder}
            ipAddress={ipAddress}
          />
        </Stack>
      </Stack>
    </ThemeProvider>
  );
};

export default Checkout;

export const getServerSideProps = withPageAuthRequired({
  getServerSideProps: async (context) => {
    let ipAddress = context.req.headers['x-real-ip'] ?? context.req.connection.remoteAddress;

    if (ipAddress === '::1') ipAddress = '127.0.0.1';

    const result = await withQueries(viewerQuery, viewerCustomer)(context);

    return {
      props: {
        ipAddress,
        ...(result as any).props
      }
    };
  }
});

const ArrowForward = styled(ArrowForwardIosRoundedIcon)(() => ({
  fill: colorTokens.iconDefault,
  width: '18px',
  height: '18px'
}));

const CreditCardIcon = styled(CreditCardOutlinedIcon)(() => ({
  fill: colorTokens.iconDefault
}));
