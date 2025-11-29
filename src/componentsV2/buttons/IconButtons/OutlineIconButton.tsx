import React, { FC } from 'react';
import { Button, styled } from '@mui/material';
import { colors } from '../../../theme/colors';
import { colorTokens } from '../../../theme/color-tokens';
import ProgressSpinner from '../../../components/ProgressSpinner';

interface OutlineIconButtonProps {
    loading?: boolean;
    disabled?: boolean;
    onClick?: () => void;
    size?: 'large' | 'medium' | 'small';
    fullWidth?: boolean;
    color?: string;
    bgColor?: string;
    children: React.ReactNode;
 };


const OutlineIconButton: FC<OutlineIconButtonProps> = ({ children, loading, disabled, onClick, size, color, bgColor }) => {
  return (
    <StyledOutlineIconButton fullWidth={false} size={size} disabled={disabled} onClick={(e) => {
        e.preventDefault()
        if (!loading) {
            onClick?.()
        }
    }} disableElevation disableFocusRipple disableTouchRipple disableRipple style={{
        color: color,
        backgroundColor: bgColor
    }}>
        {loading? <ProgressSpinner size={size === 'medium' || size === 'large' ? "24px" : "16px"} color={colors.purple500}/> : children}
    </StyledOutlineIconButton>
  )
}

export default OutlineIconButton;

const StyledOutlineIconButton = styled(Button)(({ disabled, size }) => ({
    minWidth: 'auto', //Otherwise min-width is 64px
    width: size === 'medium' || size === 'large' ? '56px' : '40px',
    height: size === 'medium' || size === 'large' ? '56px' : '40px',
    boxSizing: 'border-box',
    backgroundColor: 'inherit',
    border: `1px solid ${colors.purple500}`,
    borderRadius: '8px',
    color: colors.purple500,
    padding: size === 'medium' || size === 'large' ? '16px' : '10px',
    fontFamily: 'Poppins',
    fontSize: '16px',
    fontWeight: '500',
    lineHeight: 'auto',
    textTransform: 'none',
    opacity: disabled? '0.5' : '1',

    '&:hover': {
        backgroundColor: colors.purple100,
    },

    '&:focus': {
        boxShadow: `0 0 0 3px ${colors.purple100}`,
        backgroundColor: 'inherit'
    },

    '&:active': {
      backgroundColor: colors.purple200,
      boxShadow: 'none'
    }

 }))