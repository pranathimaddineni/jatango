import React, { FC, ReactNode } from 'react';
import { Button, ButtonProps, styled } from '@mui/material';
import { colors } from '@/theme/colors';


interface CheckoutButtonProps extends ButtonProps{
    children?: ReactNode;
};


const CheckoutButton: FC<CheckoutButtonProps> = ({children, ...props}) => {
  return (
    <StyledCheckoutButton {...props}>{children}</StyledCheckoutButton>
  )
};

export default CheckoutButton;

const StyledCheckoutButton = styled(Button)<ButtonProps>(({ disabled }) => ({
    maxWidth: '215px',
    borderRadius: '24px',
    textTransform: 'none',
    fontFamily: 'Poppins',
    fontSize: '16px',
    fontWeight: '600',
    lineHeight: 'auto',
    color: colors.black,
    backgroundColor: disabled ? `${colors.visualColor1} !important` : colors.visualColor1,
    opacity: disabled ? '0.5' : '1'
  }));