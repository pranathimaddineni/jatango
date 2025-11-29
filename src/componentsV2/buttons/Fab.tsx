import React, { FC } from 'react';
import { styled } from '@mui/material/styles';
import { colors } from '../../theme/colors';
import FabComponent, { FabProps as MUIFabProps } from '@mui/material/Fab';
import { colorTokens } from '../../theme/color-tokens';

export type FabProps = Omit<MUIFabProps, 'size' | 'color'> & {
  color?: 'primary' | 'secondary';
  size?: 'small' | 'large';
  loading?: boolean;
  fullWidth?: boolean;
};

const Fab: FC<FabProps> = ({ children, size="large", color="primary", variant = 'circular', fullWidth, onClick, ...props }) => {
  return (
    <StyledFab
      {...props}
      fullWidth={fullWidth}
      color={color}
      size={size}
      variant={variant}
      disableFocusRipple
      disableRipple
      onClick={(e) => onClick?.(e)}
    >
      {children}
    </StyledFab>
  );
};

export default Fab;

const StyledFab = styled(FabComponent)<FabProps>(({ fullWidth, color, size, variant }) => ({
  // Global styles
  width: fullWidth ? '100%' : 'fit-content',
  textTransform: 'none',
  fontFamily: 'Poppins, system-ui, Avenir, Helvetica, Arial, sans-serif',
  fontSize: '16px',
  fontStyle: 'normal',
  fontWeight: 600,
  lineHeight: 'normal',

  // Color Styles
  ...(color === 'primary' && {
    backgroundColor: `${colorTokens.backgroundPrimary} !important`,
    color: colorTokens.buttonIconDefault
  }),

  ...(color === 'secondary' && {
    backgroundColor: `${colorTokens.backgroundDefault} !important`,
    color: colorTokens.buttonIconSubtle
  }),

  // Hover Styles
  '&:hover': {
    backgroundColor: 'inherit'
  },

  // Size Styles

  ...(size === 'small' && {
    height: '40px',
    padding: `8px`
  }),

  ...(size === 'large' && {
    height: '56px',
    padding: `16px`
  }),

  ...(size === 'small' &&
    variant === 'extended' && {
      padding: `8px 16px !important`
    }),

  ...(size === 'large' &&
    variant === 'extended' && {
      padding: `8px 24px !important`
    })
}));
