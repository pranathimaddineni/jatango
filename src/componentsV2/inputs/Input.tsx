import React, { FC, ChangeEvent, ReactNode, MouseEvent } from 'react';
import TextField, { TextFieldProps } from '@mui/material/TextField';
import { styled } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import MenuItem from '@mui/material/MenuItem';
import { colorTokens } from '../../theme/color-tokens';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
import InputAdornment from '@mui/material/InputAdornment';
import { colors } from '../../theme/colors';
import { Paragraph } from '../../theme/text-variants';
import { Box } from '@mui/material';

interface InputProps {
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
  fontSize?: string;
  defaultValue?: string;
  name?: string;
  value?: any;
  margin?: string;
  multiline?: boolean;
  rows?: number;
  onClick?: (e: MouseEvent<any>) => void;
  onChange?: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | any) => void;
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
  borderColor?: string;
  primaryInput?: ReactNode;
  disablePointerEvents?: boolean;
  noNegative?: boolean;
  min?: number;
  maxLength?: number;
  ProductFieldRequired?:boolean;
}

const Input: FC<InputProps> = ({
  id,
  type,
  autoComplete,
  required,
  label,
  shrinkLabel,
  helperText,
  error,
  size,
  fontSize,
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
  borderColor,
  primaryInput,
  disablePointerEvents = true,
  noNegative,
  maxLength,
  min = 0,
  ProductFieldRequired,
  ...props
}) => {
  return (
    <StyledTextField
      {...props}
      id={id}
      type={type}
      autoComplete={autoComplete}
      select={select}
      placeholder={placeholder ? placeholder : ''}
      name={name}
      value={value}
      defaultValue={defaultValue}
      fontSize={fontSize}
      onClick={(e) => onClick?.(e)}
      onChange={(e) => onChange?.(e)}
      inputProps={{
        min: min,
        maxLength: maxLength,
        onFocus: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => onFocus?.(e),
        onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => onBlur?.(e),
        onKeyDown: (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
          if ((noNegative || min >= 0) && e.key === '-') {
            e.preventDefault();
          }
        },
        onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
          const value = parseFloat(e.target.value);
          if (!isNaN(value) && value >= min) {
            onChange?.(e);
          }
        }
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
          <InputAdornment disablePointerEvents={disablePointerEvents} position="start">
            {' '}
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
            <Box width={'90px'} border="1px solid transparent">
              {primaryInput}
            </Box>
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
      ProductFieldRequired={ProductFieldRequired}
      label={label}
      multiline={multiline}
      rows={rows}
      style={{
        margin: margin ? margin : '0 0 16px 0'
      }}
      borderColor={borderColor}
    >
      {select &&
        options &&
        options?.map((option) => (
          <StyledMenuItem key={option} value={option} selected={option == value}>
            {option}
          </StyledMenuItem>
        ))}
    </StyledTextField>
  );
};

export default Input;

const StyledTextField = styled(TextField)<InputProps>(({ required, error, disabled, value, placeholder, size, fontSize,ProductFieldRequired }) => ({
  // Target MuiTextField-root styles
  width: '100%',
  color: error ? colorTokens.textAlert : colorTokens.textSubtle,
  backgroundColor: colors.white,

  '& ::placeholder': {
    color: colorTokens.textSubtle,
    fontSize: '16px',
    lineHeight: '24px',
    letterSpacing: '0'
  },

  label: {
    fontSize: size === "small" ? "14px" : "16px",
    lineHeight: size === "small" ? "18px" : "24px",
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
    fontSize: fontSize ? `${fontSize} !important` : size === "small" ? "14px" : "16px",
    backgroundColor:ProductFieldRequired&&!value?'#D21FFF0D':'transparent',
    '& fieldset': {
      borderRadius: '8px',
      boxShadow:
        error || value || (placeholder && placeholder.length > 0)
          ? 'none'
          : 'inset 0 3px 8px 0px rgba(141,143,168,0.2)',
    },
    // Style the fieldset on focus
    '&.Mui-focused fieldset': {
      borderColor: error ? colorTokens.borderAlert : colorTokens.borderSelected,
      boxShadow: 'none'
    }
  },
  '& .MuiOutlinedInput-root.Mui-disabled': {
    '& input, & .MuiSelect-select': {
      backgroundColor: colorTokens.backgroundScreen,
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
    borderColor: colorTokens.borderDefault
  }
}));

const StyledMenuItem = styled(MenuItem)<{ selected: boolean }>(({ selected }) => ({
  backgroundColor: selected ? `${colorTokens.itemActive} !important` : 'inherit',
  fontWeight: '500'
}));

const AlertIcon = styled(ErrorOutlineRoundedIcon)(() => ({
  fill: colorTokens.iconAlert
}));
