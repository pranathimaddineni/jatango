import React, { FC, useMemo, useState } from 'react';
import { styled } from '@mui/material/styles';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import { SelectChangeEvent } from '@mui/material/Select'; // Still a named export
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { colors } from '../../theme/colors';
import { shadows } from '../../theme/shadows';

interface DropDownSelectProps {
  value: string;
  defaultValue?: string;
  name?: string;
  menuValues?: string[];
  handleChange?: (e: SelectChangeEvent<unknown>) => void;
  height?: number | string;
  width?: number | string;
  fullwidth?: boolean;
  label?: string;
  required?: boolean;
}

const DropDownSelectText: FC<DropDownSelectProps> = ({
  value,
  defaultValue,
  name,
  handleChange,
  width="68px",
  fullwidth,
  menuValues,
  label,
  required
}) => {
  const [selectFocus, setSelectFocus] = useState(false);
  const [selectEmpty, setSelectEmpty] = useState(value ? false : true);

  const theme = useMemo(
    () =>
      createTheme({
        components: {
          MuiTypography: {
            defaultProps: {
              variantMapping: {
                body1: 'span'
              }
            }
          }
        }
      }),
    []
  );

  return (
    <ThemeProvider theme={theme}>
      <StyledFormControl fullWidth={fullwidth}>
        <StyledInputLabel focus={selectFocus} id="quantity-dropdown">
          <StyledAsterisk variant="body1">{required ? '*' : ''}</StyledAsterisk>
          {label ? label : 'Units'}
        </StyledInputLabel>
        <StyledSelect
          defaultValue={defaultValue}
          fullWidth
          width={width}
          name={name}
          label="Units"
          labelId="quantity-dropdown"
          value={value}
          onChange={(e) => {
            handleChange?.(e);
            if (e.target.value === 0) {
              setSelectEmpty(true);
            }
          }}
          onFocus={() => setSelectFocus(true)}
          onBlur={() => setSelectFocus(false)}
          focus={selectFocus}
          empty={selectEmpty}
        >
            {
              menuValues?.map((item, index) => (
                <SelectOption key={index} value={item} selected={item === value}>
                  {item}
                </SelectOption>
              ))
            }
        </StyledSelect>
      </StyledFormControl>
    </ThemeProvider>
  );
};

export default DropDownSelectText;

const StyledFormControl = styled(FormControl)`
  width: 100%;
`;

const StyledSelect = styled(Select)<{ focus: boolean; width: number | string; empty: boolean }>`
  width: ${({ width }) => width};
  border-radius: 8px;

  & .MuiOutlinedInput-notchedOutline {
    color: ${({ error, focus }) => (error ? colors.red600 : focus ? colors.purple500 : '')} !important;
    border-color: ${({ error, focus }) =>
      error ? colors.red600 : focus ? colors.purple500 : colors.gray500} !important;
    border-width: ${({ error, focus }) => (error || focus ? '2px' : '1px')};
    ${({ empty }) => (!empty ? 'box-shadow: none' : shadows.innerShadow)};
  }
`;

const StyledInputLabel = styled(InputLabel)<{ focus: boolean }>`
  background-color: #fff;
  padding: 0 2px;
  color: ${({ error, focus }) => (error ? colors.red600 : focus ? colors.purple500 : '')} !important;
  font-weight: 500;
`;

const StyledAsterisk = styled(Typography)`
  color: ${colors.purple500};
`;

const SelectOption = styled(MenuItem)<{selected?: boolean}>`
  color: ${colors.black};
  font-weight: 500;

  background-color: ${({selected}) => ( selected? colors.purple300: '#fff' )} !important;
`;
