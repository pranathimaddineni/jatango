import React, { FC, useState } from 'react';
import ElementInputBase, { ElementInputBaseProps } from '@/components/payments/ElementInputBase';
import { CardExpiryElement } from '@stripe/react-stripe-js';
import { theme } from '@jatango/design';
import { StripeCardExpiryElementChangeEvent } from '@stripe/stripe-js';

export type CardExpiryInputProps = Omit<ElementInputBaseProps, 'onChange'> & {
  onChange?: (event: StripeCardExpiryElementChangeEvent) => void;
};

const CardExpiryInput: FC<CardExpiryInputProps> = ({ onChange, ...props }) => {
  const [focused, setFocused] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  return (
    <ElementInputBase isFocused={focused} hasError={error} {...props}>
      <CardExpiryElement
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

export default CardExpiryInput;
