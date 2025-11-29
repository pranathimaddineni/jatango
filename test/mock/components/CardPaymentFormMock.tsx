import React, { FC, useState, useEffect, Dispatch, SetStateAction } from 'react';
import { Box, Grid, Stack } from '@mui/material';
import Input from '@/componentsV2/inputs/Input';
import { OrderFragment } from '@/api';
import { PaymentError } from '@/pages/[shopSlug]/sales/checkout/payment-method';
import {
  StripeTextFieldNumber,
  StripeTextFieldExpiry,
  StripeTextFieldCVC
} from '@/componentsV2/inputs/stripeInputs/StripeTextFields';
import { useQuery, useMutation } from '@apollo/client';

import { CardNumberElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { useRouter } from 'next/router';
import ContainedButton from '@/componentsV2/buttons/ContainedButton';

const errorMessages = {
  cardholderName: 'Missing or Invalid Name on Card',
  cardNumber: 'Invalid Card Number',
  cardExpiry: 'Invalid Expirtation Date',
  cardCvc: 'Invalid CVC',
  zipCode: 'Invalid Zip'
};

interface PaymentFormProps {
  order?: { [key: string]: any };
  setFormValid?: boolean;
  setFailedState?: boolean;
  setManualCardEntryState?: Dispatch<SetStateAction<boolean>>;
  setOrderState?: Dispatch<SetStateAction<'draft' | 'success' | 'failure'>>;
  setPaymentError?: Dispatch<SetStateAction<PaymentError>>;
  setPlacingOrderState?: Dispatch<SetStateAction<boolean>>;
  terminateCardReaderAction?: () => void;
}

const defaultUnencryptedValues = {
  cardholderName: '',
  zipCode: ''
};

const PaymentForm: FC<PaymentFormProps> = ({
  order,
  setFormValid,
  setFailedState,
  setManualCardEntryState,
  setPlacingOrderState,
  setPaymentError,
  setOrderState,
  terminateCardReaderAction
}) => {
  const [unencryptedInputValues, setUnencryptedInputValues] = useState(defaultUnencryptedValues);
  const [unencryptedValueErrors, setUnencryptedValueErrors] = useState(defaultUnencryptedValues);
  const [isFormValid, setIsFormValid] = useState({
    cardholderName: false,
    cardNumber: false,
    cardExpiry: false,
    cardCvc: false,
    zipCode: false
  });
  const [enableCheckout, setEnableCheckout] = useState(false);

  // const {
  //   query: { orderId, shopSlug },
  //   push
  // } = useRouter();

  const [cardState, setCardState] = useState({
    cardNumber: {
      complete: false,
      error: {
        state: false,
        message: ''
      }
    },
    cardExpiry: {
      complete: false,
      error: {
        state: false,
        message: ''
      }
    },
    cardCvc: {
      complete: false,
      error: {
        state: false,
        message: ''
      }
    }
  });

  const { cardNumber, cardExpiry, cardCvc } = cardState;

  const stripe = useStripe();
  const elements = useElements();

  useEffect(() => {
    if (setFormValid) {
      setIsFormValid({
        cardholderName: true,
        cardNumber: true,
        cardExpiry: true,
        cardCvc: true,
        zipCode: true
      });
    }
  }, []);

  useEffect(() => {
    checkFormValidity();
  }, [isFormValid]);

  const handleFormValidityChange = (fieldName: string, isValid: boolean) => {
    setIsFormValid((prev) => {
      return {
        ...prev,
        [fieldName]: isValid
      };
    });
  };

  const checkFormValidity = () => {
    setEnableCheckout(true);
    const formArray = Object.entries(isFormValid);
    if (formArray.some((input) => !input[1])) {
      setEnableCheckout(false);
    }
  };

  const onElementChange = (e: any) => {
    const { empty, complete, elementType }: { empty: boolean; complete: boolean; elementType: string } = e;
    setCardState((prev) => {
      return {
        ...prev,
        [elementType]: {
          complete: empty || !complete ? false : true,
          error: {
            state: empty || !complete ? true : false,
            message: empty ? 'This field is required' : !complete ? (errorMessages as any)[elementType] : ''
          }
        }
      };
    });
    handleFormValidityChange(elementType, !empty && complete);
  };

  const handleCardInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name } = e.target;
    let { value } = e.target;

    // Error Handling
    if (value.length === 0 || (name === 'zipCode' && value.length < 5)) {
      setUnencryptedValueErrors((prev) => {
        return {
          ...prev,
          [name]: name === 'zipCode' ? 'Invalid Zip' : 'Missing or Invalid Name on Card'
        };
      });
      handleFormValidityChange(name, false);
    } else {
      // Clear errors if all checks are passed
      setUnencryptedValueErrors((prev) => {
        return {
          ...prev,
          [name]: ''
        };
      });
      handleFormValidityChange(name, true);
    }

    // Updating Input Values
    setUnencryptedInputValues((prev) => {
      // For zipcodes make sure only digits are allowed and max is five digits
      if (name === 'zipCode') {
        value = zipMask(value);
      }
      return {
        ...prev,
        [name]: value
      };
    });
  };

  const zipMask = (value: string) => {
    value = value.replace(/\D/g, '');
    value = value.slice(0, 5);

    return value;
  };

  const handleCardPaymentSubmit = async () => {
    setPlacingOrderState?.(true);
    if (setFailedState) {
        setPlacingOrderState?.(false)
        setOrderState?.('failure')
    } else {
      setPlacingOrderState?.(false)
      setOrderState?.('success')
    }
    // if (order?.payments?.nodes?.[0]?.__typename === 'StripePayment') {
    //   console.log(order.payments);
    //   setPlacingOrderState?.(true);
    //   const cardElement = elements?.getElement(CardNumberElement);
    //   const clientSecret = order?.payments?.nodes?.[0]?.clientSecret;

    //   if (cardElement && clientSecret) {
    //     stripe
    //       ?.confirmCardPayment(clientSecret, {
    //         payment_method: {
    //           card: cardElement
    //         }
    //       })
    //       .then((res) => {
    //         if (res?.paymentIntent?.status === 'succeeded') {
    //           terminateCardReaderAction?.();
    //           // push({
    //           //   pathname: `/${shopSlug}/orders/checkout/order-success`,
    //           //   query: {
    //           //     orderid: orderId
    //           //   }
    //           // });
    //         }

    //         if (res?.error) {
    //           const { code, decline_code, message } = res?.error;
    //           setPaymentError?.({
    //             errorCode: code,
    //             declinedCode: decline_code,
    //             message: message
    //           });
    //           setPlacingOrderState?.(false);
    //           setManualCardEntryState?.(false);
    //           setOrderState?.('failure');
    //         }
    //       });
    //   } else if (!clientSecret) {
    //     setPaymentError?.({
    //       errorCode: 'No client secret',
    //       message: 'Failed to reach payment server.'
    //     });
    //     setPlacingOrderState?.(false);
    //     setOrderState?.('failure');
    //   }
    // }
  };

  return (
    <>
      <Box component="form" marginBottom="16px">
        <Stack direction="column" rowGap="16px">
          <Grid container>
            <Input
              required
              label="Name on Card"
              shrinkLabel
              value={unencryptedInputValues?.cardholderName}
              error={unencryptedValueErrors?.cardholderName ? true : false}
              helperText={unencryptedValueErrors?.cardholderName}
              onChange={(e) => handleCardInputChange(e)}
              name="cardholderName"
              placeholder="John Doe"
              margin="0px"
            />
          </Grid>
          <Grid container spacing="4px">
            <Grid item xs={8}>
              <StripeTextFieldNumber
                required
                complete={cardNumber.complete}
                error={cardNumber.error.state}
                labelErrorMessage={cardNumber.error.message}
                onChange={(e) => onElementChange(e)}
              />
            </Grid>
            <Grid item xs={4}>
              <StripeTextFieldCVC
                error={Boolean(cardCvc.error.state)}
                labelErrorMessage={cardCvc.error.message}
                onChange={(e) => onElementChange(e)}
              />
            </Grid>
          </Grid>
          <Grid container spacing="4px">
            <Grid item xs={8}>
              <StripeTextFieldExpiry
                error={cardExpiry.error.state}
                labelErrorMessage={cardExpiry.error.message}
                onChange={(e) => onElementChange(e)}
              />
            </Grid>
            <Grid item xs={4}>
              <Input
                shrinkLabel
                required
                label="Zip"
                value={unencryptedInputValues?.zipCode}
                error={unencryptedValueErrors?.zipCode ? true : false}
                helperText={unencryptedValueErrors?.zipCode}
                onChange={(e) => handleCardInputChange(e)}
                name="zipCode"
                placeholder="12345"
                margin="0px"
              />
            </Grid>
          </Grid>
        </Stack>
      </Box>
      <ContainedButton size="large" fullWidth onClick={handleCardPaymentSubmit} disabled={!enableCheckout}>
        Complete Order
      </ContainedButton>
    </>
  );
};

export default PaymentForm;