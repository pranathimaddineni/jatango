import React, { ReactNode, FC } from 'react';
import { colors } from '../../theme/colors';
import ProgressSpinner from '../ProgressSpinner';

import { Button, styled } from '@mui/material';

interface PrimaryButtonProps {
  children?: ReactNode;
  disabled?: boolean;
  loading?: boolean;
  icon?: ReactNode;
  onClick?: () => void;
  loadingColor?: string;
}

const PrimaryButton: FC<PrimaryButtonProps> = ({ children, disabled, loading, icon, onClick, loadingColor }) => {
  return (
    <DefaultButton
      disabled={disabled}
      onClick={(e) => {
        e.preventDefault();
        onClick?.();
      }}
    >
      {icon && icon}
      {loading ? <ProgressSpinner size="24px" color={loadingColor} /> : children}
    </DefaultButton>
  );
};

export default PrimaryButton;

const DefaultButton = styled(Button)`
  text-transform: none;
  font-family: Poppins;
  font-size: 16px;
  font-weight: semi-bold;
  line-height: auto;
  padding: 16px;
  margin-top: 16px;
  background-color: ${colors.purple500};
  color: ${colors.white} !important;
  border-radius: 16px;
  width: 100%;
  display: flex;
  column-gap: 8px;
  opacity: ${(props) => (props.disabled ? '0.5' : '1')};

   @media (min-width: 1024px) {
  max-width: 630px;
  margin: 16px ;
  left: 0;
  right: 0;
}
`;
