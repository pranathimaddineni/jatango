import React, { FC, useState } from 'react';
import ElementInputBase, { ElementInputBaseProps } from '@/components/payments/ElementInputBase';
import { CardNumberElement } from '@stripe/react-stripe-js';
import { theme } from '@jatango/design';
import { StripeCardNumberElementChangeEvent } from '@stripe/stripe-js';

export type CardNumberInputProps = Omit<ElementInputBaseProps, 'onChange'> & {
  onChange?: (event: StripeCardNumberElementChangeEvent) => void;
};

const CardNumberInput: FC<CardNumberInputProps> = ({ onChange, ...props }) => {
  const [focused, setFocused] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  return (
    <ElementInputBase isFocused={focused} hasError={error} {...props}>
      <CardNumberElement
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(event) => {
          onChange?.(event);
          if (event.error) {
            setError(true);
          } else {
            setError(false);
          }
        }}
        options={{
          showIcon: true,
          style: {
            base: {
              fontSize: '16px',
              fontFamily: theme.fonts.body,
              color: theme.colors.black,
              '::placeholder': {
                color: theme.colors.gray[500],
                fontSize: '16px'
              }
            },
            invalid: { color: theme.colors.red[500] }
          }
        }}
      />
    </ElementInputBase>
  );
};

export default CardNumberInput;
