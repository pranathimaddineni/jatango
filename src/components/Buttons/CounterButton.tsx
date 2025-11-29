import React, { FC, ReactNode } from 'react';
import { styled } from '@mui/material/styles';
import { ButtonBase } from '@mui/material';
import { colors } from '../../theme/colors';

interface CounterButtonProps {
  disabled: boolean;
  children: ReactNode;
  onClick: () => void;
}

const CounterButton: FC<CounterButtonProps> = ({ children, disabled, onClick }) => {
  return (
    <StyledButton disabled={disabled} onClick={onClick}>
      {children}
    </StyledButton>
  );
};

export default CounterButton;

const StyledButton = styled(ButtonBase)`
  background-color: ${colors.purple500};
  color: ${colors.white};
  width: 40px;
  border-radius: 8px;

  &:disabled {
    opacity: 0.5;
  }
`;
