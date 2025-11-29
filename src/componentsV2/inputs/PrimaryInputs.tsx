import React, { FC, ChangeEvent, ReactNode, MouseEvent } from 'react';
import { TextField, styled, Stack, MenuItem, Box } from '@mui/material';
import { colorTokens } from '../../theme/color-tokens';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
import InputAdornment from '@mui/material/InputAdornment';
import { colors } from '../../theme/colors';
import { Paragraph } from '../../theme/text-variants';

interface PrimaryInputsProps {
  id?: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  disabled?: boolean;
  label?: string;
  placeholder?: string;
  helperText?: string;
  error?: boolean;
  size?: 'small' | 'medium';
  defaultValue?: string;
  name?: string;
  value?: any;
  margin?: string;
  multiline?: boolean;
  rows?: number;
  onClick?: (e: MouseEvent<any>) => void;
  onChange?: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onFocus?: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur?: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  shrinkLabel?: boolean;
  disableInputFocus?: boolean;
  select?: boolean;
  options?: string[];
  ssnFormat?: boolean;
  secondaryInput?: ReactNode;
  primaryInput?: ReactNode;
  disabledValue?:any;
  ProductFieldRequired?:boolean;
}

const PrimaryInputs: FC<PrimaryInputsProps> = ({
  id,
  type,
  autoComplete,
  required,
  label,
  shrinkLabel,
  helperText,
  error,
  size,
  disabled,
  defaultValue,
  name,
  value,
  multiline,
  rows,
  placeholder,
  onClick,
  onChange,
  onFocus,
  onBlur,
  margin,
  startIcon,
  endIcon,
  disableInputFocus,
  select,
  options,
  ssnFormat,
  secondaryInput,
  primaryInput,
  disabledValue
}) => {
  return (
    <StyledTextField
      id={id}
      type={type}
      autoComplete={autoComplete}
      select={select}
      placeholder={placeholder ? placeholder : ''}
      name={name}
      value={value}
      
      defaultValue={defaultValue}
      onClick={(e) => onClick?.(e)}
      onChange={(e) => onChange?.(e)}
      inputProps={{
        onFocus: (e) => onFocus?.(e),
        onBlur: (e) => onBlur?.(e)
      }}
      disabled={disabled}
      size={size}
      error={error}
      InputProps={{
        onFocus: (e) => {
          if (disableInputFocus) {
            e.currentTarget.blur();
          } else {
            onFocus?.(e);
          }
        },
        startAdornment: startIcon ? (
          <InputAdornment disablePointerEvents position="start">
            {startIcon}
          </InputAdornment>
        ) : ssnFormat && value && value.length > 0 ? (
          <InputAdornment position="start">
            <Paragraph size="md" color={colors.black} fontWeight={'bold'}>
              {' '}
              • • • - • • -
            </Paragraph>
          </InputAdornment>
        ) : primaryInput ? (
          <InputAdornment position="start">
            <Box width={'100px'}>{primaryInput}</Box>
          </InputAdornment>
        ) : (
          ''
        ),
        endAdornment: error ? (
          <Stack height="100%" justifyContent="center">
            <AlertIcon />
          </Stack>
        ) : endIcon ? (
          <InputAdornment position="end">{endIcon}</InputAdornment>
        ) : secondaryInput ? (
          <InputAdornment position="end">
            <Box>{secondaryInput}</Box>
          </InputAdornment>
        ) : (
          ''
        )
      }}
      InputLabelProps={{ required: false, shrink: shrinkLabel }}
      helperText={helperText}
      required={required}
      label={label}
      multiline={multiline}
      rows={rows}
      style={{
        margin: margin ? margin : '0 0 16px 0'
      }}
    >
      {select &&
        options &&
        options?.map((option) => (
          <StyledMenuItem key={option} value={option} selected={option == value} disabled={option == disabledValue}>
            {option}
          </StyledMenuItem>
        ))}
    </StyledTextField>
  );
};

export default PrimaryInputs;

const StyledTextField = styled(TextField)<{ borderColor?: string,ProductFieldRequired?:boolean }>(
  ({ required, error, disabled, value, placeholder,ProductFieldRequired }) => ({
    // Target MuiTextField-root styles
    width: '100%',
    color: error ? colorTokens.textAlert : colorTokens.textSubtle,
    backgroundColor: 'transparent',
    border: '1px solid transparent',

    '& ::placeholder': {
      color: colorTokens.textSubtle,
      fontSize: '16px',
      lineHeight: '24px',
      letterSpacing: '0',
    },

    label: {
      fontSize: '16px',
      lineHeight: '24px',
      letterSpacing: '0'
    },
    'label::before': {
      content: required ? '"*"' : '""',
      color: colorTokens.iconAlert
    },
    'label::after': {
      content: '""'
    },
    // Style the label on focus
    '& label.Mui-focused': {
      color: error ? colorTokens.textAlert : colorTokens.textSubtle,
      marginTop: '0',
      zIndex: '0'
    },
    '& .MuiOutlinedInput-root': {
      backgroundColor:ProductFieldRequired&&!value?'#D21FFF0D':'transparent',
      '& fieldset': {
        borderRadius: '8px',
        border: 'none',
      },
      // Style the fieldset on focus
      '&.Mui-focused fieldset': {
        border: 'none',
        boxShadow: 'none'
      }
    },
   

    '& .MuiOutlinedInput-root.Mui-disabled': {
      '& input, & .MuiSelect-select': {
        backgroundColor: 'transparent',
        border: '1px solid transparent',
        '-webkit-text-fill-color': colorTokens.textDefault,
        pointerEvents: 'none'
      }
    },
    // Style the helper text
    '& p.MuiFormHelperText-root': {
      marginTop: '4px',
      fontSize: '12px',
      lineHeight: '18px',
      letterSpacing: '0'
    },

    '.css-1d3z3hw-MuiOutlinedInput-notchedOutline': {
        border: '1px solid transparent',
    }
  })
);

const StyledMenuItem = styled(MenuItem)<{ selected: boolean }>(({ selected }) => ({
  backgroundColor: selected ? `${colorTokens.itemActive} !important` : 'inherit',
  fontWeight: '500'
}));

const AlertIcon = styled(ErrorOutlineRoundedIcon)(() => ({
  fill: colorTokens.iconAlert
}));
