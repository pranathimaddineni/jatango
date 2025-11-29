import React, { FC } from 'react';
import { Button, styled } from '@mui/material';
import { colorTokens } from '../../../theme/color-tokens';
import ProgressSpinner from '../../../components/ProgressSpinner';

interface GhostIconButtonProps {
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  size?: 'large' | 'medium' | 'small';
  fullWidth?: boolean;
  color?: string;
  bgColor?: string;
  children: React.ReactNode;
  active?: boolean;
  disableFocusShadow?: boolean;
}

const GhostIconButton: FC<GhostIconButtonProps> = ({
  children,
  loading,
  disabled,
  onClick,
  size,
  color,
  bgColor,
  active,
  disableFocusShadow
}) => {
  return (
    <StyledGhostIconButton
      active={active}
      fullWidth={false}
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
      disableFocusShadow={disableFocusShadow}
      style={{
        color: color,
        backgroundColor: bgColor
      }}
    >
      {loading ? (
        <ProgressSpinner
          size={size === 'medium' || size === 'large' ? '24px' : '16px'}
          color={colorTokens.textDefault}
        />
      ) : (
        children
      )}
    </StyledGhostIconButton>
  );
};

export default GhostIconButton;

const StyledGhostIconButton = styled(Button)<{ active?: boolean; disableFocusShadow?: boolean }>(
  ({ disabled, size, active, disableFocusShadow }) => ({
    minWidth: 'auto', //Otherwise min-width is 64px
    width: size === 'medium' || size === 'large' ? '56px' : '40px',
    height: size === 'medium' || size === 'large' ? '56px' : '40px',
    boxSizing: 'border-box',
    backgroundColor: active ? colorTokens.borderDefault : 'inherit',
    border: `1px solid ${colorTokens.borderDefault}`,
    borderRadius: '8px',
    color: `${colorTokens.textSubtle} !important`,
    // padding: size === 'medium' || size === 'large' ? '16px' : '10px',
    fontFamily: 'Poppins',
    fontSize: '16px',
    fontWeight: '500',
    lineHeight: 'auto',
    textTransform: 'none',
    opacity: disabled ? '0.5' : '1',
    boxShadow: 'none',

    '&:hover': {
      backgroundColor: colorTokens.backgroundHover
    },

    '&:focus': {
      boxShadow: active || disableFocusShadow ? 'none' : `0 0 0 3px #e1e3f5`,
      backgroundColor: active ? colorTokens.borderDefault : 'inherit'
    }
  })
);