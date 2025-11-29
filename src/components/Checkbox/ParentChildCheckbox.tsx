import React, { FC } from 'react';
import { colors } from '../../theme/colors';
import { styled } from '@mui/material/styles';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import IndeterminateCheckBoxIcon from '@mui/icons-material/IndeterminateCheckBox';
import { colorTokens } from '@/theme/color-tokens';

interface ParentChildCheckboxProps {
  checked: boolean | undefined;
  childrenChecked: boolean[] | undefined;
  handleChangeParent: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const ParentChildCheckbox: FC<ParentChildCheckboxProps> = ({ checked, handleChangeParent, childrenChecked }) => {
  const parentChecked = checked !== undefined ? checked : false;
  let indeterminate = false;
  if (checked !== undefined && childrenChecked) {
    const allChecked = childrenChecked.every((value) => value);
    const someChecked = childrenChecked.some((value) => value);
    indeterminate = !allChecked && someChecked;
  }
  return (
    <FormControlLabel
      label=""
      control={
        <StyledCheckbox
          checked={parentChecked}
          indeterminate={indeterminate}
          indeterminateIcon={<IndeterminateCheckBoxIcon />}
          onChange={handleChangeParent}
        />
      }
    />
  );
};

export default ParentChildCheckbox;

export const StyledCheckbox = styled(Checkbox)`
  color: ${colors.gray300};

  &.Mui-checked {
    color: ${colors.purple500};
  }
  & .MuiSvgIcon-root {
    font-size: 28px;
  }
  &.MuiCheckbox-indeterminate .MuiSvgIcon-root {
    color: ${colorTokens.iconAccent};
  }
`;
