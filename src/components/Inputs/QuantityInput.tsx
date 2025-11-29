import React, { FC } from 'react';
import { styled } from '@mui/material/styles';
import TextField from '@mui/material/TextField';

interface QuantityInputProps {
  value: number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

const QuantityInput: FC<QuantityInputProps> = ({ value, onChange }) => {
  return (
    <>
      <StyledInput
        label="Units"
        size="small"
        variant="outlined"
        inputMode="numeric"
        value={value}
        onChange={(e) => {
          onChange?.(e);
        }}
      />
    </>
  );
};

export default QuantityInput;

const StyledInput = styled(TextField)`
  font-family: Inter;
  font-size: 16px;
  box-sizing: border-box;
  width: 68px;
  border-radius: 8px;
`;
