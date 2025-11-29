import React, { Dispatch, FC, SetStateAction, useState } from 'react';

import { CardNumberElement } from '@stripe/react-stripe-js';
import { StripeCardNumberElementChangeEvent } from '@stripe/stripe-js';
import { colors } from '../../theme/colors';

import StripeInputContainer from './StripeInputContainer';

interface CardNumberInputProps {
  size?: string;
  required?: boolean;
  name?: string;
  type?: string;
  onChange?: (e: StripeCardNumberElementChangeEvent) => void;
  setFormError?: Dispatch<SetStateAction<{ cardNumber: boolean; cardCvc: boolean; cardExpirationDate: boolean; }>>;
}

const CardNumberInput: FC<CardNumberInputProps> = ({ required, onChange, setFormError }) => {
  const [inputFocus, setInputFocusState] = useState<boolean>(false);
  const [fieldEmpty, setFieldEmpty] = useState<boolean>(true);
  const [fieldError, setFieldError] = useState<{ state: boolean; message: string | undefined}>({ state: false, message: '' });

  const handleOnChange = (e: StripeCardNumberElementChangeEvent) => {
    if (e.empty) {
      setFieldEmpty(true);
    } else {
      setFieldEmpty(false);
    }

    onChange?.(e);
    if (e.error || e.empty || !e.complete) {
      setFieldError({
        state: true,
        message: !e.complete ? "Your card number is incomplete" : e.empty ? 'This field is required' : e.error?.message
      });
      setFormError?.((prev) => {
        return {
          ...prev,
          cardNumber: true
        }
      })
    } else {
      setFieldError({
        state: false,
        message: ''
      });
      setFormError?.((prev) => {
        return {
          ...prev,
          cardNumber: false
        }
      })
    }
  };

  return (
    <>
      <StripeInputContainer
        required={required}
        label="Card Number"
        focus={inputFocus}
        empty={fieldEmpty}
        error={fieldError}
      >
        <CardNumberElement
          onBlur={() => setInputFocusState((prev) => !prev)}
          onChange={(e) => handleOnChange(e)}
          options={{
            showIcon: true,
            style: {
              base: {
                fontSize: '16px',
                fontFamily: 'Inter, sans-serif',
                fontWeight: '200',
                color: colors.black,
                '::placeholder': {
                  color: 'transparent',
                  fontSize: '16px'
                }
              },
              invalid: { color: colors.red600 }
            }
          }}
        />
      </StripeInputContainer>
    </>
  );
};

export default CardNumberInput;
