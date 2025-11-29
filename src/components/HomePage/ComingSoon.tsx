import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import React, { FC } from 'react';
import { Heading } from '../../theme/text-variants';
import { colors } from '../../theme/colors';
import Celebrate from '../../img/celebrate.svg';

interface ComingSoonProps {}

const ComingSoon: FC<ComingSoonProps> = () => {
  return (
    <Banner
      width={'100%'}
      display={'flex'}
      justifyContent={'center'}
      bgcolor={colors.yellow500}
      alignItems={'center'}
      gap={'5px'}
    >
      <Celebrate />
      <WelcomeText size="md" fontWeight={'bold'}>
        All New Website Coming Soon!
      </WelcomeText>
      <Celebrate />
    </Banner>
  );
};

export default ComingSoon;

const WelcomeText = styled(Heading)`
  @media (max-width: 820px) {
    font-size: 16px;
  }
`;

const Banner = styled(Box)`
  padding-top: 13px;
  padding-bottom: 13px;
  @media (max-width: 820px) {
    padding-top: 18px;
    padding-bottom: 18px;
  }
`;
