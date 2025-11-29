import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { Button, styled } from '@mui/material';
import { FC } from 'react';
import ProgressSpinner from '../../components/ProgressSpinner';
import { colors } from '../../theme/colors';

interface ButtonWithChevronProps {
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

const ButtonWithChevron: FC<ButtonWithChevronProps> = ({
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
    <StyledButtonWithChevron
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
        borderColor: borderColor,
      }}
    >
      {loading ? (
        <ProgressSpinner size={size === 'medium' || size === 'large' ? '24px' : '16px'} color={loaderColor} />
      ) : (
        <span>{children}</span>
      )}
      <ChevronRightIcon className="chevron-icon" />
    </StyledButtonWithChevron>
  );
};

export default ButtonWithChevron;

const StyledButtonWithChevron = styled(Button)<{ width?: string }>(({ disabled, size, width }) => ({
  backgroundColor: 'white',
  border: `1px solid ${colors.purple500}`,
  borderRadius: size === 'medium' || size === 'large' ? '16px' : '8px',
  paddingTop: '16px',
  paddingBottom: '16px',
  minWidth: width || '100px',
  height: size === 'medium' || size === 'large' ? '56px' : '40px',
  fontFamily: 'Poppins',
  fontSize: size === 'small' ? '14px' : '16px',
  lineHeight: 'auto',
  textTransform: 'none',
  opacity: disabled ? '0.5' : '1',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between', 

  '&:focus': {
    boxShadow: 'none',
    backgroundColor: 'inherit'
  },

  '&:active': {
    boxShadow: 'none'
  },

  '.chevron-icon': {
    marginLeft: 'auto', 
    // color: disabled ? `${colors.purple200}` : `${colors.purple500}`,
  }
}));