import React, { FC } from 'react';
import { Button, styled } from '@mui/material';
import { colors } from '@/theme/colors';
import { colorTokens } from '@/theme/color-tokens';
import ProgressSpinner from '@/components/ProgressSpinner';

interface ContainedButtonProps {
    loading?: boolean;
    disabled?: boolean;
    onClick?: () => void;
    size?: 'large' | 'medium' | 'small';
    fullWidth?: boolean;
    color?: string;
    bgColor?: string;
    children: React.ReactNode;
 };


const FacebookButton: FC<ContainedButtonProps> = ({ children, loading, disabled, onClick, size, fullWidth, color, bgColor }) => {
  return (
    <StyledContainedButton fullWidth={fullWidth} size={size} disabled={disabled} onClick={(e) => {
        e.preventDefault()
        if (!loading) {
            onClick?.()
        }
    }} disableElevation disableFocusRipple disableTouchRipple disableRipple style={{
        color: color,
        backgroundColor: bgColor
    }}>
        {loading? <ProgressSpinner size={size === 'medium' || size === 'large' ? "24px" : "16px"} color="#fff"/> : children}
    </StyledContainedButton>
  )
}

export default FacebookButton;

const StyledContainedButton = styled(Button)(({ disabled, size }) => ({
    boxSizing: 'border-box',
    backgroundColor: colorTokens.buttonBackgroundFacebook,
    borderRadius: size === 'medium' || size === 'large' ? '16px' : '8px',
    color: '#fff !important',
    paddingTop: '16px',
    paddingBottom: '16px',
    minWidth: '100px',
    height: size === 'medium' || size === 'large' ? '56px' : '40px',
    fontFamily: 'Poppins',
    fontSize: '16px',
    fontWeight: '500',
    lineHeight: 'auto',
    textTransform: 'none',
    opacity: disabled? '0.5' : '1',

    '&:hover': {
        backgroundColor: colorTokens.buttonBackgroundFacebookHover
    },

    '&:focus': {
        boxShadow: `0 0 0 3px ${colors.purple100}`, 
    },

    '&:active': {
        backgroundColor: colorTokens.buttonBackgroundFacebookHover,
        boxShadow: 'none',
    }
 }))