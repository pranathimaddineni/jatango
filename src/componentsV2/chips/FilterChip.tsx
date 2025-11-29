import React, { FC } from 'react';
import Chip from '@mui/material/Chip';
import { styled } from '@mui/material/styles';
import ClearIcon from '@mui/icons-material/Clear';
import { colorTokens } from '../../theme/color-tokens';
import { fontWeight, Paragraph, textVariant } from '../../theme/text-variants';
import CheckIcon from '@mui/icons-material/Check';
import AddIcon from '@mui/icons-material/Add';
interface FilterChipProps {
  label: string;
  handleClick?: () => void;
  active?: boolean;
  selectedFilter?: boolean;
  removeSelected?: () => void;
  labelSize?: textVariant;
  backgroundColor?: string;
  color?: string;
  fontWeight?: fontWeight;
  border?: string;
  isCommonChip?: boolean;
}

const FilterChip: FC<FilterChipProps> = ({
  label,
  handleClick,
  active,
  selectedFilter,
  removeSelected,
  labelSize,
  backgroundColor,
  color,
  fontWeight,
  border,
  isCommonChip = false
}) => {
  return (
    <StyledChip
      onClick={handleClick}
      active={active}
      labelSize={labelSize}
      border={border}
      style={{
        backgroundColor: backgroundColor,
        width: isCommonChip ? 'fit-content' : 'auto'
      }}
      label={
        <Paragraph
          size={labelSize || 'md'}
          color={color || colorTokens.textDefault}
          display={'flex'}
          alignItems={'center'}
          fontWeight={fontWeight || 'regular'}
        >
          {isCommonChip && <CustomAddIcon fontSize='small' />}
          {active && <CustomCheckIcon fontSize="small" />} {label}
          {selectedFilter && <CustomClearIcon fontSize="small" onClick={() => removeSelected?.() || undefined} />}
        </Paragraph>
      }
    />
  );
};

export default FilterChip;

const StyledChip = styled(Chip)<{ active?: boolean; labelSize?: textVariant; border?: string }>(
  ({ theme, active, labelSize, border }) => ({
    backgroundColor: active ? colorTokens.itemActive : colorTokens.backgroundChip,
    height: labelSize === '2xs' ? '19px' : '32px',
    border: active ? 'none' : border || `1px solid ${theme.palette.divider}`,
    '&:hover': {
      backgroundColor: active ? colorTokens.itemActive : colorTokens.backgroundChip
    },
    '&:active': {
      backgroundColor: active ? colorTokens.itemActive : colorTokens.backgroundChip
    }
  })
);

const CustomCheckIcon = styled(CheckIcon)`
  color: ${colorTokens.iconHeavy}!important;
  margin-right: 4px;
`;

const CustomClearIcon = styled(ClearIcon)`
  color: ${colorTokens.iconDefault}!important;
  margin-left: 8px;
`;

const CustomAddIcon = styled(AddIcon)`
  color: ${colorTokens.iconDefault}!important;
  margin-right: 4px;
`;