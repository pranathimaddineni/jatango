import React, { FC } from 'react';
import { Button, styled } from '@mui/material';
import { colors } from '../../theme/colors';
import ProgressSpinner from '../../components/ProgressSpinner';
import { colorTokens } from '../../theme/color-tokens';

interface GhostButtonProps {
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  size?: 'large' | 'medium' | 'small';
  fullWidth?: boolean;
  color?: string;
  borderColor?: string;
  loaderColor?: string;
  width?: string;
}

const GhostButton: FC<GhostButtonProps> = ({
  children,
  loading,
  disabled,
  onClick,
  size,
  fullWidth,
  color,
  borderColor,
  loaderColor = colors.purple500,
  width
}) => {
  return (
    <StyledGhostButton
      fullWidth={fullWidth}
      size={size}
      disabled={disabled}
      width={width}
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
        borderColor: borderColor
      }}
    >
      {loading ? (
        <ProgressSpinner size={size === 'medium' || size === 'large' ? '24px' : '16px'} color={loaderColor} />
      ) : (
        children
      )}
    </StyledGhostButton>
  );
};

export default GhostButton;

const StyledGhostButton = styled(Button)<{ width?: string }>(({ disabled, size, width }) => ({
  backgroundColor: 'inherit',
  border: `1px solid ${colorTokens.borderDefault}`,
  color: `${colorTokens.textDefault}`,
  borderRadius: size === 'medium' || size === 'large' ? '16px' : '8px',
  paddingTop: '16px',
  paddingBottom: '16px',
  minWidth: width || '100px',
  height: size === 'medium' || size === 'large' ? '56px' : '40px',
  fontFamily: 'Poppins',
  fontSize: '16px',
  fontWeight: '600',
  lineHeight: 'auto',
  textTransform: 'none',
  opacity: disabled ? '0.5' : '1',

  '&:hover': {
    backgroundColor: colorTokens.ghostButtonBackgroundHover
  },

  '&:focus': {
    boxShadow: `0 0 0 3px ${colorTokens.ghostButtonBorderFocused}`,
    backgroundColor: 'inherit'
  },

  '&:active': {
    backgroundColor: colorTokens.ghostButtonBackgroundActive,
    boxShadow: 'none'
  }
}));
