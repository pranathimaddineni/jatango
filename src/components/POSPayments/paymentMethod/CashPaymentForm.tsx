import React, { FC, useState, Dispatch, SetStateAction, ChangeEvent } from 'react';
import Input from '../../../componentsV2/inputs/Input';
import { OrderFragment } from '../../../api';
import { useUpdateOrderPaymentMethod, useCollectCashPaymentForOrder, useCancelCardReaderAction } from '@/api/index';
import { PaymentError } from '../../../pages/[shopSlug]/sales/checkout/payment-method';
import ContainedButton from '../../../componentsV2/buttons/ContainedButton';
import { useRouter } from 'next/router';
import Box from '@mui/material/Box';

interface CashPaymentFormProps {
  order?: OrderFragment;
  setPaymentError?: Dispatch<SetStateAction<PaymentError>>;
  setPlacingOrderState?: Dispatch<SetStateAction<boolean>>;
  terminateCardReaderAction?: () => void;
}

const CashPaymentForm: FC<CashPaymentFormProps> = ({
  order,
  setPaymentError,
  setPlacingOrderState,
  terminateCardReaderAction,
}) => {
  const [fieldError, setFieldError] = useState<{
    state: boolean;
    message: string;
  }>({
    state: false,
    message: ''
  });

  const [amountPaid, setAmountPaid] = useState<string | undefined>(undefined);
  const [isValid, setIsValid] = useState<boolean>(false);

  const [updateOrderPaymentMethod] = useUpdateOrderPaymentMethod();
  const [collectCashPaymentForOrder] = useCollectCashPaymentForOrder();

  const { push, query: { orderId, shopSlug } } = useRouter();

  const currencyMask = (value: string) => {
    // Allows only numbers and decimals
    value = value.replace(/[^.0-9]/g, '');

    return value;
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setIsValid(true);
    const { value } = e.target;
    let maskedValue = currencyMask(value);
    if (order?.total && maskedValue && +maskedValue < +order?.total.amount) {
      setFieldError({
        state: true,
        message: 'Amount paid is inadequate'
      });
      setIsValid(false);
    } else {
      setFieldError({
        state: false,
        message: ''
      });
    }

    if (maskedValue?.length === 0) {
      setIsValid(false);
      setFieldError({
        state: true,
        message: 'This field is required'
      });
    }

    setAmountPaid(maskedValue);
  };

  const changePaymentMethodToCash = async () => {
    if (order?.customerId) {
      try {
        const response = await updateOrderPaymentMethod({
          customerId: order.customerId,
          isCash: true,
          orderId: order.id
        });

        if (response?.order?.payments?.nodes?.[0]?.__typename === 'CashPayment') {
          return 'cash';
        } else {
          return 'card';
        }
      } catch (error) {
        setPaymentError?.({
          errorCode: '',
          declinedCode: '',
          message: 'Something went wrong while processing the payment, please try again.'
        });
      }
    }
  };

  const collectCashPayment = async () => {
    terminateCardReaderAction?.();
    setPlacingOrderState?.(true);
    if (order?.customerId && amountPaid) {
      try {
        const response = await collectCashPaymentForOrder({
          customerId: order?.customerId,
          cashCollected: +amountPaid * 100,
          orderId: order.id
        });

        return response;
      } catch (error) {
        setPlacingOrderState?.(false);
      }
    }
  };

  const handleCashPaymentSubmit = async () => {
    if (order?.payments?.nodes?.[0]?.__typename === 'CashPayment') {
      collectCashPayment().then(() => {
        push({
          pathname: `/${shopSlug}/orders/checkout/order-success`,
          query: {
            orderid: orderId
          }
        });
      });
    } else {
      if (order?.total) {
        changePaymentMethodToCash().then((res) => {
          if (res === 'cash') {
            collectCashPayment().then(() => {
              push({
                pathname: `/${shopSlug}/orders/checkout/order-success`,
                query: {
                  orderid: orderId
                }
              });
            });
          }
        });
      }
    }
  };

  return (
    
    <Box maxWidth={"430px"} margin={"0 auto"}>
    <Input
        required
        label="Amount Paid"
        value={amountPaid}
        error={fieldError.state}
        helperText={fieldError.message}
        onChange={(e) => {
          handleInputChange(e);
        }}
      />
      <ContainedButton size="large" fullWidth onClick={handleCashPaymentSubmit} disabled={!isValid}>
        Complete Order
      </ContainedButton>

    </Box>
     
   
  );
};

export default CashPaymentForm;
