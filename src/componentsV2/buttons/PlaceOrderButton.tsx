import React, { FC, useState } from 'react';
import ContainedButton from './ContainedButton';
import { Stack } from '@mui/material';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { CardDeclineCode, CheckoutFragment, Maybe, PaymentError, PaymentErrorCode, PaymentFragment, PaymentStatus, ShopOrderFragment, Show, toGidString, useCreateOrderFromCheckout } from '@/api';
import { useRouter } from 'next/router';
import { useStripe } from '@stripe/react-stripe-js';

interface PlaceOrderButtonProps {
  disabled?: boolean;
  checkout: CheckoutFragment;
  show: Show;
  setPaymentErrorCode?: React.Dispatch<React.SetStateAction<PaymentErrorCode | null>>;
  setCardDeclineCode?: React.Dispatch<React.SetStateAction<CardDeclineCode | null>>;
  setPlacingOrder?: React.Dispatch<React.SetStateAction<boolean>>;
  ipAddress?: string;
}

const PlaceOrderButton: FC<PlaceOrderButtonProps> = ({ disabled = true, checkout, show, setPaymentErrorCode, setCardDeclineCode, ipAddress, setPlacingOrder }) => {
//   const [placingOrder, setPlacingOrder] = useState(false);
  const { push, query } = useRouter();
  const [createOrder, { order }] = useCreateOrderFromCheckout();
  const stripe = useStripe();

  const isStripePayment = (
    payment: PaymentFragment
  ): payment is Extract<PaymentFragment, { clientSecret?: string | null; stripePaymentIntentId: string }> => {
    return 'clientSecret' in payment && 'stripePaymentIntentId' in payment;
  };

  const confirmPayment = async (payment: PaymentFragment, shopOrder: ShopOrderFragment) => {
    if (isStripePayment(payment)) {
      if (stripe && payment?.clientSecret) {
        const { error } = await stripe.confirmCardPayment(payment?.clientSecret);
        if (error) {
          console.error(error);
          setPlacingOrder?.(false);
          setPaymentErrorCode?.((error.code?.toUpperCase() as PaymentErrorCode) ?? null);
          setCardDeclineCode?.((error.decline_code?.toUpperCase() as CardDeclineCode) ?? null);
        } else {
          await push(`/live/${query.shopSlug}/${query.showSlug}/v2/checkout?id=${checkout?.id}`);
        }
      } else {
        setPlacingOrder?.(false);
        console.error('No payment client secret.');
      }
    }
  };

  const onPlaceOrder = async () => {
    setPlacingOrder?.(true);

    try {
      const { order, errors } = await createOrder({
        checkoutId: checkout?.id!,
        ipAddress,
        showId: show?.id ? toGidString('Show', show?.id as string) : null
      });

      const shopOrder = order?.shopOrders?.nodes?.[0];
      const payment = order?.payments?.nodes?.[0];

      // Need to write payment confirmation logic and error handling
      if (shopOrder?.shop && payment && payment.__typename === 'StripePayment') {
        // If payment has succeeded, then redirect user to success page
        if (payment?.status === PaymentStatus.SUCCEEDED) {
          push(`/live/${query.shopSlug}/${query.showSlug}/v2/checkout/complete?id=${checkout?.id}`);
        } else if (
          // Else if payment requires some action, then attempt to confirm payment
          payment?.status === PaymentStatus.REQUIRES_CONFIRMATION ||
          payment?.status === PaymentStatus.REQUIRES_ACTION
        ) {
          await confirmPayment(payment, shopOrder);
        } else {
          if (payment?.errorCode) {
            setPlacingOrder?.(false);
            setPaymentErrorCode?.(payment.errorCode ?? null);
            setCardDeclineCode?.(payment?.cardDeclineCode ?? null);
          }
        }
      }

      if (errors) {
        setPlacingOrder?.(false);

        console.warn(errors);

        const paymentError = errors.find((e) => e.__typename === 'PaymentError') as Maybe<PaymentError>;

        console.warn('Payment error', paymentError);

        if (paymentError) {
          console.warn('Payment error', paymentError);

          setPaymentErrorCode?.(paymentError.errorCode ?? null);
          setCardDeclineCode?.(paymentError.cardDeclineCode ?? null);
        }

        if (errors.find((e) => e.__typename === 'NoItemsError')) {
          // toast.error('Error placing order, please contact support.');
          // datadogRum.addError('NoItemsError', {
          //   checkout
          // });
        }
      }
    } catch (error) {
      // Show Error Snackbar
    }
  };

  return (
    <ContainedButton size="large" disabled={disabled} onClick={onPlaceOrder}>
      <Stack direction="row" columnGap="16px">
        <CheckRoundedIcon />
        Place Order
      </Stack>
    </ContainedButton>
  );
};

export default PlaceOrderButton;


