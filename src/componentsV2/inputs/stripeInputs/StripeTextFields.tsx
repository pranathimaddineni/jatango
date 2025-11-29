import * as React from 'react';
import { CardCvcElement, CardExpiryElement, CardNumberElement } from '@stripe/react-stripe-js';
import TextField, { TextFieldProps } from '@mui/material/TextField';
import StripeInput from './StripeInput';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import { colors } from '../../../theme/colors';
import { colorTokens } from '../../../theme/color-tokens';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
import { fontSize } from 'styled-system';

export type StripeElement = typeof CardCvcElement | typeof CardExpiryElement | typeof CardNumberElement;

interface StripeTextFieldProps<T extends StripeElement>
  extends Omit<TextFieldProps, 'onChange' | 'inputComponent' | 'inputProps'> {
  inputProps?: React.ComponentProps<T>;
  labelErrorMessage?: string | null;
  onChange?: React.ComponentProps<T>['onChange'];
  stripeElement?: T;
  complete?: boolean;
}

export const StripeTextField = <T extends StripeElement>(props: StripeTextFieldProps<T>) => {
  const {
    helperText,
    InputLabelProps,
    InputProps = {},
    inputProps,
    complete,
    error,
    labelErrorMessage,
    stripeElement,
    size,
    ...other
  } = props;

  return (
    <StyledTextField
      size={size}
      placeholder
      complete={complete}
      variant="outlined"
      fullWidth
      InputLabelProps={{
        ...InputLabelProps,
        shrink: true,
        required: false
      }}
      error={error}
      InputProps={{
        ...InputProps,
        endAdornment: error ? (
          <Stack height="100%" justifyContent="center">
            <AlertIcon />
          </Stack>
        ) : (
          ''
        ),
        inputProps: {
          ...inputProps,
          ...InputProps.inputProps,
          component: stripeElement,
        },
        inputComponent: StripeInput
      }}
      helperText={error ? labelErrorMessage : helperText}
      {...(other as any)}
    />
  );
};

export function StripeTextFieldNumber(props: StripeTextFieldProps<typeof CardNumberElement>) {
  return <StripeTextField label="Card Number" stripeElement={CardNumberElement} {...props} />;
}

export function StripeTextFieldExpiry(props: StripeTextFieldProps<typeof CardExpiryElement>) {
  return <StripeTextField label="Expiration Date" stripeElement={CardExpiryElement} {...props} />;
}

export function StripeTextFieldCVC(props: StripeTextFieldProps<typeof CardCvcElement>) {
  return <StripeTextField label="CVC" stripeElement={CardCvcElement} {...props} />;
}

const StyledTextField = styled(TextField)<{ complete?: boolean}>(
  ({ required, error, disabled, value, complete, placeholder, size }) => ({
    // Target MuiTextField-root styles
    width: '100%',
    color: error ? colorTokens.textAlert : colorTokens.textSubtle,
    // marginBottom: '16px',

    label: {
      fontSize: '14px',
      lineHeight: '24px',
      letterSpacing: '0'
    },
    'label::before': {
      content: required ? '"*"' : '""',
      color: error ? '#bc2935' : colors.purple500
    },
    'label::after': {
      content: '""'
    },
    // Style the label on focus
    '& label.Mui-focused': {
      color: error ? '#bc2935' : '#555771', //Replace this with TextSubtle Color Variable when created
      marginTop: '0'
    },
    '& .MuiOutlinedInput-root': {
      fontSize: "16px",

      '& fieldset': {
        borderRadius: '8px',
        boxShadow: error || value || placeholder || complete ? 'none' : 'inset 0 3px 8px 0px rgba(141,143,168,0.2)', // Replace with inner shadow variable
        backgroundColor: disabled ? '#f1f2fa' : 'inherit'
      },
      // Style the fieldset on focus
      '&.Mui-focused fieldset': {
        borderColor: error ? '#bc2935' : colors.purple500,
        boxShadow: 'none'
      }
    },
    // Style the helper text
    '& p.MuiFormHelperText-root': {
      marginTop: '4px',
      fontSize: '12px',
      lineHeight: '18px',
      letterSpacing: '0'
    }
  })
);

const AlertIcon = styled(ErrorOutlineRoundedIcon)(() => ({
  fill: colorTokens.iconAlert
}));
