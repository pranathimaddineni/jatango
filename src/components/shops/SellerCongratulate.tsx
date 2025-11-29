import { Box, ThemeProvider, createTheme } from '@mui/material';
import React, { FC, useMemo } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import Congratulate from '../../img/congratulate.json';
import dynamic from 'next/dynamic';

interface SellerCongratulateProps {
  isIncomplete?: boolean;
}
export const Lottie = dynamic(() => import('lottie-react'), { ssr: false });

const SellerCongratulate: FC<SellerCongratulateProps> = ({ isIncomplete }) => {
  const theme = useMemo(() => createTheme(), []);
  const details = isIncomplete
    ? {
        title: 'Dive Back In!',
        subtitle: 'Looks like you need to finish setting up your shop.',
        description: 'Let’s pick up where you left off and get everything ready to start selling.'
      }
    : {
        title: 'Congratulations!',
        subtitle: 'You’re on your way to becoming a seller.',
        description: 'Let’s collect some more information about your shop.'
      };

  return (
    <ThemeProvider theme={theme}>
      <Box paddingTop={'48px'} paddingLeft={'24px'} paddingRight={'24px'}>
        <Heading size="2xl" textAlign={'center'} color={colorTokens.textAccent}>
          {details.title}
        </Heading>
        <Box display={'flex'} justifyContent={'center'} paddingTop={'24px'}>
          <Lottie animationData={Congratulate} loop={false} />
        </Box>
        <Heading size="lg" color={colorTokens.textPrimary} textAlign={'center'} paddingTop={'24px'}>
          {details.subtitle}
        </Heading>
        <Paragraph size="md" paddingTop={'8px'} textAlign={'center'} paddingBottom={'24px'} color={'#000000'}>
          {details.description}
        </Paragraph>
      </Box>
    </ThemeProvider>
  );
};
export default SellerCongratulate;
