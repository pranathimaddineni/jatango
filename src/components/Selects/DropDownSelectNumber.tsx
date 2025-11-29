import React, { FC, useState } from 'react';
import { styled } from '@mui/material/styles';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import { SelectChangeEvent } from '@mui/material/Select';
import { colors } from '../../theme/colors';
import { shadows } from '../../theme/shadows';

const menuValues = [1, 2, 3, 4, 5, 6, 7, 8, 9, '10+'];

interface DropDownSelectProps {
  quantity: number;
  available: number;
  handleChange?: (e: SelectChangeEvent<unknown>) => void;
  height?: number | string;
  width?: number | string;
  fullwidth?: boolean;
  label?: string;
  noLabel?: boolean;
}

const DropDownSelectNumber: FC<DropDownSelectProps> = ({ available, quantity, handleChange, height, width, fullwidth, label, noLabel=false }) => {
  const [selectFocus, setSelectFocus] = useState(false);
  const [selectEmpty, setSelectEmpty] = useState(quantity ? false : true);
  return (
    <FormControl fullWidth={fullwidth}>
      {
        !noLabel && (
          <StyledInputLabel focus={selectFocus} id="quantity-dropdown">
          Units
        </StyledInputLabel>
        )
      }
      <StyledSelect
        height={height ? height : '40px'}
        width={width ? width : '68px'}
        label={noLabel ? null : label ?? "Units"}
        labelId="quantity-dropdown"
        value={quantity}
        onChange={(e) => handleChange?.(e)}
        onFocus={() => setSelectFocus(true)}
        onBlur={() => setSelectFocus(false)}
        focus={selectFocus}
        empty={selectEmpty}
      >
        {quantity && quantity > 9 && (
          <MenuItem disabled value={quantity}>
            {quantity}
          </MenuItem>
        )}
        {menuValues?.map((value, index) => (
          <MenuItem disabled={+value > available || (value === '10+' && available < 10)} key={index} value={value}>
            {value}
          </MenuItem>
        ))}
      </StyledSelect>
    </FormControl>
  );
};

export default DropDownSelectNumber;

const StyledSelect = styled(Select)<{
  focus: boolean;
  height: number | string;
  width: number | string;
  empty: boolean;
}>`
  width: ${({ width }) => width};
  height: ${({ height }) => height};
  border-radius: 8px;

  & .MuiOutlinedInput-notchedOutline {
    border-color: ${({ error, focus }) => (error ? colors.red600 : focus ? colors.purple500 : '')} !important;
    box-shadow: none;
    border-width: ${({ error, focus }) => (error || focus ? '2px' : '1px')};
    ${({ empty }) => (!empty ? 'box-shadow: none' : shadows.innerShadow)};
  }
`;

const StyledInputLabel = styled(InputLabel)<{ focus: boolean }>`
  background-color: #fff;
  padding: 0 8px;
  color: ${({ error, focus }) => (error ? colors.red600 : focus ? colors.purple500 : '')} !important;
`;
