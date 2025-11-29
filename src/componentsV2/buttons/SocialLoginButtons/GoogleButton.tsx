import React, { FC } from 'react';
import { Button, styled } from '@mui/material';
import { colors } from '@/theme/colors';
import ProgressSpinner from '@/components/ProgressSpinner';

interface OutlineButtonProps {
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  size?: 'large' | 'medium' | 'small';
  fullWidth?: boolean;
  color?: string;
  borderColor?: string;
  loaderColor?: string;
}

const GoogleButton: FC<OutlineButtonProps> = ({
  children,
  loading,
  disabled,
  onClick,
  size,
  fullWidth,
  color,
  borderColor,
  loaderColor = colors.purple500
}) => {
  return (
    <StyledOutlineButton
      fullWidth={fullWidth}
      size={size}
      disabled={disabled}
      onClick={(e) => {
        e.preventDefault();
        if (!loading) {
          onClick?.();
        }
      }}
      disableElevation
      disableFocusRipple
      disableTouchRipple
      disableRipple
      style={{
        color: color,
        backgroundColor: `${colors.white}`,
        borderColor: borderColor
      }}
    >
      {loading ? (
        <ProgressSpinner size={size === 'medium' || size === 'large' ? '24px' : '16px'} color={loaderColor} />
      ) : (
        children
      )}
    </StyledOutlineButton>
  );
};

export default GoogleButton;

const StyledOutlineButton = styled(Button)(({ disabled, size }) => ({
  backgroundColor: 'inherit',
  border: `1px solid ${colors.black}`,
  color: `${colors.black}`,
  borderRadius: size === 'medium' || size === 'large' ? '16px' : '8px',
  paddingTop: '16px',
  paddingBottom: '16px',
  minWidth: '100px',
  height: size === 'medium' || size === 'large' ? '56px' : '40px',
  fontFamily: 'Poppins',
  fontSize: '16px',
  fontWeight: '600',
  lineHeight: 'auto',
  textTransform: 'none',
  opacity: disabled ? '0.5' : '1',

  '&:hover': {
    backgroundColor: colors.gray100
  },

  '&:focus': {
    boxShadow: `0 0 0 3px ${colors.purple100}`,
    backgroundColor: 'inherit'
  },

  '&:active': {
    backgroundColor: colors.gray200,
    boxShadow: 'none'
  }
}));
