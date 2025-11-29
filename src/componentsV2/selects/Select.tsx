import React, { FC, ChangeEvent, ReactNode } from 'react';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import { colorTokens } from '../../theme/color-tokens';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
import InputAdornment from '@mui/material/InputAdornment';

interface MenuProps {
  id?: string;
  children?: any;
  required?: boolean;
  disabled?: boolean;
  label?: string;
  placeholder?: string;
  helperText?: string;
  error?: boolean;
  size?: 'small' | 'medium';
  defaultValue?: string;
  name?: string;
  value?: string;
  margin?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onFocus?: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur?: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  shrinkLabel?: boolean;
}

const Select: FC<MenuProps> = ({
  id,
  children,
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
  placeholder,
  onChange,
  onFocus,
  onBlur,
  margin,
  startIcon,
  endIcon
}) => {
  return (
    <StyledTextField
      id={id}
      select
      placeholder={placeholder ? placeholder : ''}
      name={name}
      value={value}
      defaultValue={defaultValue}
      onChange={(e) => onChange?.(e)}
      onFocus={(e) => onFocus?.(e)}
      onBlur={(e) => onBlur?.(e)}
      disabled={disabled}
      size={size}
      error={error}
      InputProps={{
        startAdornment: startIcon ? (
          <InputAdornment disablePointerEvents position="start">
            {startIcon}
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
        ) : (
          ''
        )
      }}
      InputLabelProps={{ required: false, shrink: shrinkLabel }} // This prevents material ui from adding an asterisk after the label
      helperText={helperText}
      required={required}
      label={label}
      style={{
        margin: margin ? margin : '0 0 16px 0'
      }}
    >
        {children}
    </StyledTextField>
  );
};

export default Select;

const StyledTextField = styled(TextField)(({ required, error, disabled, value, placeholder }) => ({
  // Target MuiTextField-root styles
  width: '100%',
  color: error ? colorTokens.textAlert : colorTokens.textSubtle,

  '& ::placeholder': {
    color: colorTokens.textPlaceholder,
    fontSize: '16px',
    lineHeight: '24px',
    letterSpacing: '0'
  },

  label: {
    fontSize: '16px',
    lineHeight: '24px',
    letterSpacing: '0'
  },
  'label::before': {
    content: required ? '"*"' : '""',
    color: colorTokens.textAlert,
  },
  'label::after': {
    content: '""'
  },
  // Style the label on focus
  '& label.Mui-focused': {
    color: error ? colorTokens.textAlert : colorTokens.textSubtle,
    marginTop: '0',
    zIndex: '0',
  },
  '& .MuiOutlinedInput-root': {
    '& fieldset': {
      borderRadius: '8px',
      boxShadow:
        error || value || (placeholder && placeholder.length > 0)
          ? 'none'
          : 'inset 0 3px 8px 0px rgba(141,143,168,0.2)',
      backgroundColor: 'inherit'
    },
    // Style the fieldset on focus
    '&.Mui-focused fieldset': {
      borderColor: error ? colorTokens.borderAlert : colorTokens.borderSelected,
      boxShadow: 'none'
    }
  },
  '& .MuiOutlinedInput-root.Mui-disabled': {
    '& input': {
      backgroundColor: colorTokens.backgroundScreen,
      '-webkit-text-fill-color': colorTokens.textDefault,
    }
  },
  // Style the helper text
  '& p.MuiFormHelperText-root': {
    marginTop: '4px',
    fontSize: '12px',
    lineHeight: '18px',
    letterSpacing: '0'
  }
}));

const AlertIcon = styled(ErrorOutlineRoundedIcon)(() => ({
  fill: colorTokens.iconAlert,
}))