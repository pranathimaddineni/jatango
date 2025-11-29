import React, { ReactNode, FC } from 'react';
import { colors } from '../../theme/colors';
import ProgressSpinner from '../ProgressSpinner';

import { Button, styled } from '@mui/material';

interface OutlinedButtonProps {
  children?: ReactNode;
  disabled?: boolean;
  loading?: boolean;
  icon?: ReactNode;
  onClick?: () => void;
}

const OutlinedButton: FC<OutlinedButtonProps> = ({ children, disabled, loading, icon, onClick }) => {
  return (
    <OutlinedVariant
      variant="outlined"
      size="large"
      fullWidth
      disabled={disabled}
      onClick={(e) => {
        e.preventDefault();
        onClick?.();
      }}
    >
      {icon && icon}
      {loading ? <ProgressSpinner size="24px" /> : children}
    </OutlinedVariant>
  );
};

export default OutlinedButton;

const OutlinedVariant = styled(Button)`
  background: white;
  color: ${colors.purple500};
  border: 1px solid ${colors.purple500};
  border-radius: 16px;
  font-family: Poppins;
  font-size: 16px;
  font-weight: 600;
  line-height: auto;
  height: 56px;
  font-size: 16px;
  text-transform: none;
  &:hover {
    border: 1px solid ${colors.purple500};
    background-color: ${colors.purple100};
  }
`;
