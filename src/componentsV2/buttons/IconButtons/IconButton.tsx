import React, { FC } from 'react';
import { Button, styled } from '@mui/material';
import { colorTokens } from '../../../theme/color-tokens';
import ProgressSpinner from '../../../components/ProgressSpinner';

interface IconButtonProps {
    loading?: boolean;
    disabled?: boolean;
    onClick?: () => void;
    size?: 'large' | 'medium' | 'small';
    fullWidth?: boolean;
    color?: string;
    bgColor?: string;
    children: React.ReactNode;
 };

const IconButton: FC<IconButtonProps> = ({ children, loading, disabled, onClick, size, color, bgColor }) => {
  return (
    <StyledIconButton fullWidth={false} size={size} disabled={disabled} onClick={(e) => {
        e.preventDefault()
        if (!loading) {
            onClick?.()
        }
    }} disableElevation disableFocusRipple disableTouchRipple disableRipple style={{
        color: color,
        backgroundColor: bgColor
    }}>
        {loading? <ProgressSpinner size={size === 'medium' || size === 'large' ? "24px" : "16px"} color={colorTokens.iconPrimary}/> : children}
    </StyledIconButton>
  )
}

export default IconButton;

const StyledIconButton = styled(Button)(({ disabled, size, color }) => ({
    minWidth: 'auto', //Otherwise min-width is 64px
    height: size === 'large' ? '56px' : '40px',
    boxSizing: 'border-box',
    backgroundColor: 'inherit',
    // border: `1px solid ${colorTokens.borderDefault}`,
    borderRadius: '8px',
    color: `${colorTokens.textSubtle}`,
    padding: size === 'medium' || size === 'large' ? '16px' : '10px',
    fontFamily: 'Poppins',
    fontSize: '16px',
    fontWeight: '500',
    lineHeight: 'auto',
    textTransform: 'none',
    opacity: disabled? '0.5' : '1',

    '&:hover': {
        backgroundColor: colorTokens.backgroundHover,
    },

    '&:focus': {
        boxShadow: `0 0 0 3px #e1e3f5`,
        backgroundColor: 'inherit'
    },

    '&:active': {
      backgroundColor: colorTokens.borderDefault,
      boxShadow: 'none'
    }

 }))