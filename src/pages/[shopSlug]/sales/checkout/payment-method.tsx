import React, { FC, useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import SubPageLayout from '../../../../layouts/SubPageLayout';
import { styled } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import SegmentedButton from '../../../../components/Buttons/SegmentedButton';
import CardPaymentForm from '../../../../components/POSPayments/paymentMethod/CardPaymentForm';
import CashPaymentForm from '../../../../components/POSPayments/paymentMethod/CashPaymentForm';
import { useProcessCardReaderPaymentIntent, getId } from '@/api';
import { toGidString } from '@/api/index';
import { useOrder } from '@/api/orders';
import { useCancelCardReaderAction } from '@/api/index';
import OutlineButton from '../../../../componentsV2/buttons/OutlineButton';
import { colorTokens } from '../../../../theme/color-tokens';
import { Paragraph } from '../../../../theme/text-variants';
import FailureStateUI from '../../../../components/POSPayments/paymentMethod/FailureStateUI';
import OrderSummary from '../../../../components/POSPayments/paymentMethod/OrderSummary';
import ProcessingOrderUI from '../../../../components/POSPayments/paymentMethod/ProcessingOrderUI';
import CardReaderWebsocket from '../../../../componentsV2/cardReader/CardReaderWebsocket';

interface PaymentMethodProps {}

export type PaymentError = {
  errorCode: string | undefined;
  declinedCode?: string | undefined;
  message: string | undefined;
};

const PaymentMethod: FC<PaymentMethodProps> = () => {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash'>('card');
  const [manualCardEntry, setManualCardEntryState] = useState<boolean>(false);
  const [placingOrder, setPlacingOrderState] = useState<boolean>(false);
  const [orderState, setOrderState] = useState<'draft' | 'success' | 'failure'>('draft');
  const [paymentError, setPaymentError] = useState<PaymentError>({
    errorCode: undefined,
    declinedCode: undefined,
    message: undefined
  });
  const [cardReaderOnline, setCardReaderOnline] = useState<boolean>(false);
  const [processCardReaderPaymentIntent, { error }] = useProcessCardReaderPaymentIntent();
  const [cancelCardReaderAction] = useCancelCardReaderAction();

  const { query, push } = useRouter();
  const { shopSlug, orderId } = query;

  const { order: loadedOrder, refetch: refetchOrder } = useOrder(
    orderId ? toGidString('Order', orderId as string) : ''
  );

  let itemQuantity = 0;

  const isLineItems = loadedOrder?.orderLineItems?.nodes?.length && loadedOrder?.orderLineItems?.nodes?.length > 0;
  const isShipmentItems = loadedOrder?.orderShipments?.nodes?.length && loadedOrder?.orderShipments?.nodes?.length > 0;

  if (isLineItems) {
    loadedOrder?.orderLineItems?.nodes?.forEach((node) => {
      itemQuantity += node.quantity;
    });
  } else if (isShipmentItems) {
    loadedOrder?.orderShipments?.nodes?.[0]?.orderShipmentLineItems?.nodes?.forEach((node) => {
      itemQuantity += node.totalQuantity;
    });
  }

  useEffect(() => {
    if (error?.message.includes('offline')) {
      setCardReaderOnline(false);
    }
  }, [error]);

  const processCardReader = async () => {
    if (loadedOrder?.id) {
      try {
        const response = await processCardReaderPaymentIntent({
          orderId: loadedOrder.id
        });
        setCardReaderOnline(true);
        return response;
      } catch (error) {}
    }
  };

  const handleCardReaderSuccess = () => {
    if (loadedOrder) {
      setPlacingOrderState(true);
      setTimeout(() => {
        setOrderState('success');
        push(`/${shopSlug}/orders/checkout/order-success?orderid=${getId(loadedOrder.id)}`);
      }, 1500);
    }
  };

  const handleCardReaderFailure = () => {
    setPlacingOrderState(true);
    // Refetch order
    refetchOrder(loadedOrder?.id);
    setTimeout(() => {
      setPlacingOrderState(false);
      setOrderState('failure');
    }, 1500);
  };

  const restartCardReader = () => {
    processCardReader();
    setOrderState('draft');
  };

  useEffect(() => {
    if (loadedOrder?.payments?.nodes?.[0]?.cardDeclineCode) {
      setPaymentError({
        declinedCode: loadedOrder?.payments?.nodes?.[0]?.cardDeclineCode,
        errorCode: '',
        message: 'Your card has been declined'
      });
      setPlacingOrderState(true);
      setTimeout(() => {
        setPlacingOrderState(false);
        setOrderState('failure');
      }, 1500);
    }
  }, [loadedOrder?.payments?.nodes?.[0]?.cardDeclineCode]);

  const terminateCardReaderAction = async () => {
    if (loadedOrder?.customerId && loadedOrder.payments?.nodes?.[0]?.id) {
      const response = await cancelCardReaderAction({
        customerId: loadedOrder.customerId,
        paymentId: loadedOrder.payments.nodes[0].id
      });

      return response;
    }
  };

  return (
    <>
      <CardReaderWebsocket
        onMount={processCardReader}
        onSuccess={handleCardReaderSuccess}
        onFailure={handleCardReaderFailure}
      />
      <ProcessingOrderUI placingOrder={placingOrder} />
      <SubPageLayout title="Payment Method" containerPadding="80px 24px 24px 24px">
        {loadedOrder && <OrderSummary order={loadedOrder} itemQuantity={itemQuantity} />}

        <SegmentedButton
          left={
            <>
              <CardIcon />
              Card
            </>
          }
          leftOnClick={() => {
            setPaymentMethod('card');
          }}
          right={
            <>
              <CashIcon />
              Cash
            </>
          }
          rightOnClick={() => {
            setPaymentMethod('cash');
            setManualCardEntryState(false);
          }}
        />

        {loadedOrder && paymentMethod === 'cash' && (
          <CashPaymentForm
            setPlacingOrderState={setPlacingOrderState}
            terminateCardReaderAction={terminateCardReaderAction}
            order={loadedOrder}
          />
        )}

        {paymentMethod == 'card' && !manualCardEntry && (
          <Stack direction="column" alignItems="center" spacing="16px">
            {orderState === 'failure' && (
              <FailureStateUI restartCardReader={restartCardReader} errorMessage={paymentError?.message} />
            )}
            {orderState !== 'failure' && (
              <Paragraph textAlign="center" size="lg" color={colorTokens.textSubtle}>
                {cardReaderOnline
                  ? 'Swipe/tap/insert credit card'
                  : 'Please connect a Card Reader'}
              </Paragraph>
            )}
            <Paragraph size="lg" color={colorTokens.textSubtle}>
              OR
            </Paragraph>
            <OutlineButton
              size="small"
              onClick={() => {
                setManualCardEntryState(true);
              }}
            >
              Enter Manually
            </OutlineButton>
          </Stack>
        )}

        {loadedOrder && paymentMethod == 'card' && manualCardEntry && (
          <CardPaymentForm
            order={loadedOrder}
            setManualCardEntryState={setManualCardEntryState}
            setOrderState={setOrderState}
            setPlacingOrderState={setPlacingOrderState}
            setPaymentError={setPaymentError}
            terminateCardReaderAction={terminateCardReaderAction}
          />
        )}
      </SubPageLayout>
    </>
  );
};

export default PaymentMethod;

const CardIcon = styled(CreditCardIcon)`
  height: 18px;
  width: 18px;
  margin-right: 5px;
`;

const CashIcon = styled(AttachMoneyIcon)`
  height: 18px;
  width: 18px;
  margin-right: 5px;
`;
