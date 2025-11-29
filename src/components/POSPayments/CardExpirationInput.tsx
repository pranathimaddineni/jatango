import React, { Dispatch, FC, SetStateAction, useState } from 'react';

import { CardExpiryElement } from '@stripe/react-stripe-js';
import { StripeCardExpiryElementChangeEvent } from '@stripe/stripe-js';
import { colors } from '../../theme/colors';

import StripeInputContainer from './StripeInputContainer';

interface CardExpirationInputProps {
  size?: string;
  required?: boolean;
  name?: string;
  type?: string;
  onChange?: (e: StripeCardExpiryElementChangeEvent) => void;
  setFormError?: Dispatch<SetStateAction<{ cardNumber: boolean; cardCvc: boolean; cardExpirationDate: boolean }>>;
}

const CardExpirationInput: FC<CardExpirationInputProps> = ({ required, onChange, setFormError }) => {
  const [inputFocus, setInputFocusState] = useState<boolean>(false);
  const [fieldEmpty, setFieldEmpty] = useState<boolean>(true);
  const [fieldError, setFieldError] = useState<{ state: boolean; message: string | undefined }>({ state: false, message: '' });

  const handleOnChange = (e: StripeCardExpiryElementChangeEvent) => {
    if (e.empty) {
      setFieldEmpty(true);
    } else {
      setFieldEmpty(false);
    }

    onChange?.(e);
    if (e.error || e.empty || !e.complete) {
      setFieldError({
        state: true,
        message: !e.complete ? "Your card's expiration date is incomplete" : e.empty ? 'This field is required' : e.error?.message
      });
      setFormError?.((prev) => {
        return {
          ...prev,
          cardExpirationDate: true
        };
      });
    } else {
      setFieldError({
        state: false,
        message: ''
      });
      setFormError?.((prev) => {
        return {
          ...prev,
          cardExpirationDate: false
        };
      });
    }
  };

  return (
    <>
      <StripeInputContainer required={required} label="Expiration Date" focus={inputFocus} empty={fieldEmpty} error={fieldError}>
        <CardExpiryElement
          onFocus={() => setInputFocusState(true)}
          onBlur={() => setInputFocusState(false)}
          onChange={(e) => handleOnChange(e)}
          options={{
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

export default CardExpirationInput;

