import FormControl from '@mui/material/FormControl';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import { styled } from '@mui/material/styles';

import React, { FC } from 'react';
import { colors } from '../../theme/colors';
import { shadows } from '../../theme/shadows';


interface DropDownInputProps {
  label?: string;
  size?: string;
  required?: boolean;
  name?: string;
  select?: boolean;
  type?: 'text' | 'number' | 'email';
  value: string | number | null;

  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  options: { value: string; label: string }[];
}

const DropDownInput: FC<DropDownInputProps> = ({ name, label, required, value, onChange, options }) => {
  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChange?.(e);
  };
  // A valid `.value` member is required to avoid a missing key error
  const optionsWithNonnullValue = options.filter((option) => option.value !== undefined && option.value !== '');
  return (
    <FormControl key={name} sx={{ minWidth: 120 }}>
      <StyledInput
        name={name}
        label={`${required ? '*' : ''}${label}`}
        onChange={(e) => handleOnChange(e)}
        value={value}
        select
      >
        {optionsWithNonnullValue?.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </StyledInput>
    </FormControl>
  );
};

export default DropDownInput;

const StyledInput = styled(TextField)`
  width: 100%;
  margin-top: 12px;

  & .MuiOutlinedInput-root.Mui-focused fieldset {
    border-color: ${({ error }) => (error ? colors.red600 : colors.purple500)};
    border-width: 2px;
    box-shadow: none;
  }

  & label.MuiFormLabel-root {
    font-family: Inter;
    color: ${colors.gray800};
    font-size: 16px;
    font-weight: 500;
    letter-spacing: 0;
  }

  & .MuiOutlinedInput-root fieldset {
    border: 1px solid #a0a3bc;
    border-radius: 8px !important;
    ${shadows.innerShadow}
  }
  & .MuiSelect-select {
    padding-top: 15px;
  }
`;
