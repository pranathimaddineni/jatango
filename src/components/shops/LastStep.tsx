import { Box, ThemeProvider, createTheme } from '@mui/material';
import React, { FC, useMemo } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import LastStepAnimation from '../../img/last-step.json';
import { Lottie } from './SellerCongratulate';

interface LastStepProps {}

const LastStep: FC<LastStepProps> = ({}) => {
  const theme = useMemo(() => createTheme(), []);
  return (
    <ThemeProvider theme={theme}>
      <Box paddingTop={'48px'} paddingLeft={'24px'} paddingRight={'24px'}>
        <Heading size="2xl" textAlign={'center'} color={colorTokens.textAccent}>
          Last Step!{' '}
        </Heading>
        <Box display={'flex'} justifyContent={'center'} paddingTop={'24px'}>
          <Lottie animationData={LastStepAnimation} loop={false} />
        </Box>
        <Heading size="lg" color={colorTokens.textPrimary} textAlign={'center'} paddingTop={'24px'}>
          Let’s personalize your profile.{' '}
        </Heading>
        <Paragraph size="md" paddingTop={'8px'} textAlign={'center'} paddingBottom={'24px'} color={'#000000'}>
          Let’s get a few more details about you as a seller so people can find your shop and you can start selling!{' '}
        </Paragraph>
      </Box>
    </ThemeProvider>
  );
};
export default LastStep;
