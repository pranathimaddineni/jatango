import React, { FC } from 'react';
import Card from '@mui/material/Card';
import { CardProps } from '@mui/material/Card';
import { styled } from '@mui/material/styles';
import MuiCardContent from '@mui/material/CardContent';
import { colorTokens } from '../../theme/color-tokens';
import { colors } from '../../theme/colors';

interface CategoryCardProps extends CardProps {
  selected?: boolean;
  imageUrl?: string;
}

const CategoryCard: FC<CategoryCardProps> = (props) => {
  return (
    <StyledCard {...props}>
      <CardContent>{props.children}</CardContent>
    </StyledCard>
  );
};

export default CategoryCard;

const StyledCard = styled(Card)<CategoryCardProps>(({ selected, imageUrl }) => ({
  padding: '0 !important',
  boxShadow: '0px 2px 8px 0px rgba(141, 143, 168, 0.22), inset 0px -2px 8px 0px rgba(141, 143, 168, 0.22)',
  border: `1px solid ${colorTokens.borderDefault}`,
  borderRadius: '8px',
  backgroundImage: selected ? 'none' : `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), url(${imageUrl})`,
  backgroundColor: selected ? colors.blue500 : 'transparent',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  transition: 'all ease-in-out 0.2s'
}));

const CardContent = styled(MuiCardContent)(() => ({
  padding: '0px !important'
}));
