import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import React, { FC } from 'react';
import { colors } from '../../theme/colors';
import { colorTokens } from '../../theme/color-tokens';
import { Paragraph } from '../../theme/text-variants';

interface CardNumberCardProps {
  number: number;
}

const CardNumberCard: FC<CardNumberCardProps> = ({ number }) => {
  return (
    <CardNumber>
      <Paragraph size="md" fontWeight="bold" color={colorTokens.textPrimary}>
        {number}
      </Paragraph>
    </CardNumber>
  );
};

export default CardNumberCard;

const CardNumber = styled(Box)(() => ({
  padding: '0px 4px',
  borderRadius: '0px 0px 4px 0px',
  backgroundColor: colors.white,
  position: 'absolute',
  top: '0',
  left: '0'
}));
