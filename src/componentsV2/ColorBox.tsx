import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import { colorTokens } from '../theme/color-tokens';
import { FC } from 'react';

interface ColorBoxProps {
  color?: string;
  variant?: 'shipping' | 'variant';
  size?: 'small' | 'large';
  selected?: boolean;
  onClick?: () => void;
}

const ColorBox: FC<ColorBoxProps> = ({ color, variant = 'shipping', selected = false, onClick, size = 'large' }) => {
  return variant === 'shipping' ? (
    <StyledColorBox color={color} variant={variant} marginRight="4px" />
  ) : (
    <SelectedColor size={size} selected={selected} onClick={() => onClick?.()}>
      <StyledColorBox size={size} color={color} variant={variant} />
    </SelectedColor>
  );
};

export default ColorBox;

const StyledColorBox = styled(Box)<ColorBoxProps>(({ color, variant, size }) => ({
  display: 'inline-block',
  boxSizing: "border-box",
  width: variant === 'variant' ? (size === 'small' ? '24px' : '40px') : '1rem',
  height: variant === 'variant' ? (size === 'small' ? '24px' : '40px') : '1rem',
  borderRadius: variant === 'variant' ? '20px' : '50%',
  border: '1px solid',
  verticalAlign: 'middle',
  backgroundColor: color || 'transparent'
}));

const SelectedColor = styled(Box)<ColorBoxProps & { selected: boolean }>(({ selected, size }) => ({
  height: size === 'small' ? '26px' : '46px',
  width: size === 'small' ? '26px' : '46px',
  borderRadius: '40px',
  border: `2px solid ${selected ? colorTokens.borderSelected : 'transparent'}`,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center'
}));
