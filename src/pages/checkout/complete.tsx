import React, { useEffect, useState } from 'react';
import { Page } from '@/lib';
import { useRouter } from 'next/router';
import ShopLayout from '@/layouts/ShopLayout';
import { Body1, Button, Center, Paragraph, Spinner, VStack } from '@jatango/design';
import { CheckCircle, CloseCircle } from '@jatango/icons';
import { useInterval } from 'react-use';
import { usePayment } from '@/api/payments/hooks';
import { PaymentStatus, toGidString } from '@/api';

const COUNTDOWN_DURATION = 10;

const CheckoutCompletePage: Page = () => {
  const [countdown, setCountdown] = useState<number>(COUNTDOWN_DURATION);
  const { query, replace } = useRouter();
  const { payment, loading, refetch } = usePayment(toGidString('Payment', (query?.paymentId as string) ?? ''));

  useInterval(() => {
    if (countdown > 0 && payment?.status === PaymentStatus.SUCCEEDED) {
      setCountdown(countdown - 1);
    } else {
      refetch().then(() => {
        console.log('Refetched payment status');
      });
    }
  }, 1000);

  useEffect(() => {
    if (countdown === 0) replace(query.returnTo as string);
  }, [countdown]);

  let statusView;

  if (
    loading ||
    payment?.status === PaymentStatus.REQUIRES_ACTION ||
    payment?.status === PaymentStatus.PROCESSING ||
    payment?.status === PaymentStatus.REQUIRES_CONFIRMATION ||
    payment?.status === PaymentStatus.REQUIRES_PAYMENT_METHOD ||
    payment?.status === PaymentStatus.REQUIRES_CAPTURE
  ) {
    statusView = (
      <VStack alignItems="center">
        <Spinner size="6rem" color="gray.500" />
        <Paragraph>Processing payment...</Paragraph>
      </VStack>
    );
  } else if (payment?.status === PaymentStatus.SUCCEEDED) {
    statusView = (
      <VStack alignItems="center">
        <CheckCircle color="green.600" size="6rem" />
        <Paragraph>Thank you for your purchase!</Paragraph>
      </VStack>
    );
  } else {
    statusView = (
      <VStack alignItems="center">
        <CloseCircle color="red.600" size="6rem" />
        <Paragraph>Error processing payment</Paragraph>
      </VStack>
    );
  }

  return (
    <Center height="100%" width="100%">
      <VStack alignItems="center" spacing="3rem">
        {statusView}
        {payment?.status === PaymentStatus.SUCCEEDED && (
          <VStack alignItems="center" spacing="3rem">
            <Button colorScheme="primary" onPress={() => replace(query.returnTo as string)}>
              Return to show
            </Button>
            <Body1>Returning to show in {countdown}</Body1>
          </VStack>
        )}
      </VStack>
    </Center>
  );
};

CheckoutCompletePage.layout = ShopLayout;

export default CheckoutCompletePage;
