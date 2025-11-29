import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { Paragraph, Heading } from '@/theme/text-variants';
import ContainedButton from '@/componentsV2/buttons/ContainedButton';
import TextButton from '@/componentsV2/buttons/TextButton';
import { useRouter } from 'next/router';
import { useCheckout, useCreateOrderFromCheckout, useShowBySlug } from '@/api';
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';
import { colorTokens } from '@/theme/color-tokens';
import { loadStripe } from '@stripe/stripe-js';
import { toast } from 'react-toastify';
import { useState } from 'react';

const theme = createTheme({});

const AfterPayCheckout = () => {
  const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_API_KEY!);
  const router = useRouter();
  const { shopSlug, showSlug, id } = router.query;
  const { checkout } = useCheckout(id as string);
  const [createOrder] = useCreateOrderFromCheckout();
  const [placingOrder, setPlacingOrder] = useState(false);
  const { show } = useShowBySlug(shopSlug as string, showSlug as string);
  
  const fetchIpAddress = async () => {
    try {
      const response = await fetch('https://api.ipify.org?format=json');
      const { ip } = await response.json();
      return ip;
    } catch (err) {
      console.error('Failed to fetch IP address:', err);
      return '127.0.0.1';
    }
  };

  const getClientSecret = async () => {
    try {
      const ipAddress = await fetchIpAddress();
      const result = await createOrder({
        checkoutId: checkout?.id!,
        ipAddress,
        showId: show?.id,
        isAfterpay: true
      });
      
      const payment = result?.order?.payments?.nodes?.[0];
      return payment?.__typename === 'StripePayment' ? payment.clientSecret : null;
    } catch (error) {
      toast.error('Error preparing Afterpay payment. Please try again.');
      return null;
    }
  };

  const redirectToAfterPayPage = async (clientSecret: string) => {
    const stripe = await stripePromise;
    const returnTo = `/live/${shopSlug}/${showSlug}/v2`;
    const { address } = checkout?.shippingCustomerAddress || {};
    
    try {
      const { error } = await stripe!.confirmAfterpayClearpayPayment(clientSecret, {
        payment_method: {
          billing_details: {
            email: checkout?.shippingCustomerAddress?.customer?.email || '',
            name: address?.name || '',
            address: {
              line1: address?.line1 || '',
              city: address?.cityLocality || '',
              state: address?.stateProvince || '',
              country: address?.countryCode || '',
              postal_code: address?.postalCode || ''
            }
          }
        },
        return_url: `${window.location.origin}${returnTo}/checkout/verify-payment?id=${id}`
      });

      if (error) {
        toast.error('Error processing Afterpay payment. Please try again.');
      }
    } catch (err) {
      toast.error('Failed to open Afterpay. Please try again.');
    }
  };

  const handleAfterPayButtonClick = async () => {
    setPlacingOrder(true);
    try {
      const stripe = await stripePromise;
      if (!stripe) {
        throw new Error('Payment system initialization failed');
      }

      const clientSecret = await getClientSecret();
      if (clientSecret) {
        await redirectToAfterPayPage(clientSecret);
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Payment processing failed');
    } finally {
      setPlacingOrder(false);
    }
  };

  const handleBack = () => {
    router.push(`/live/${shopSlug}/${showSlug}/v2/checkout/payment-methods?id=${id}`);
  };


  return (
    <ThemeProvider theme={theme}>
      <Box>
        <Stack direction="row" alignItems="center" justifyContent="space-between" p="0 16px 0 0">
          <TextButton size="small" onClick={handleBack}>
            <Stack direction="row" columnGap="4px">
              <ArrowBackOutlinedIcon />
              Back
            </Stack>
          </TextButton>
          <Heading size="md" color={colorTokens.textPrimary}>
            Afterpay
          </Heading>
        </Stack>
      </Box>

      <Box width="358px" margin="32px auto">
        <Stack direction="column" alignItems="center" spacing="16px">
          <Paragraph size="lg">
            Pay in 4 interest-free payments of ${(Number(checkout?.total?.amount) / 4).toFixed(2)} each.
          </Paragraph>
          <Paragraph size="sm">
            You will be redirected to the Afterpay website to fill out your payment information. You will be
            redirected back to our site to complete your order.
          </Paragraph>
          <ContainedButton
            size="large"
            fullWidth={true}
            onClick={handleAfterPayButtonClick}
            disabled={placingOrder}
          >
            {placingOrder ? 'Processing...' : 'Pay With Afterpay'}
          </ContainedButton>
        </Stack>
      </Box>
    </ThemeProvider>
  );
};

export default AfterPayCheckout;