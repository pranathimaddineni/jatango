import { Box, ThemeProvider, createTheme } from '@mui/material';
import React, { FC, useMemo } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import Financial from '../../img/financial.json';
import { Lottie } from './SellerCongratulate';

interface SetUpFinancialsProps {}

const SetUpFinancials: FC<SetUpFinancialsProps> = ({}) => {
  const theme = useMemo(() => createTheme(), []);
  return (
    <ThemeProvider theme={theme}>
      <Box paddingTop={'48px'} paddingLeft={'24px'} paddingRight={'24px'}>
        <Heading size="2xl" textAlign={'center'} color={colorTokens.textAccent}>
          Awesome!
        </Heading>
        <Box display={'flex'} justifyContent={'center'} paddingTop={'24px'}>
          <Lottie animationData={Financial} loop={false} />
        </Box>
        <Heading size="lg" color={colorTokens.textPrimary} textAlign={'center'} paddingTop={'24px'}>
          Now lets figure out how you’ll get paid.
        </Heading>
        <Paragraph size="md" paddingTop={'8px'} textAlign={'center'} paddingBottom={'24px'} color={'#000000'}>
          We need to collect some financial details for tax purposes and so we can pay you!
        </Paragraph>
      </Box>
    </ThemeProvider>
  );
};
export default SetUpFinancials;
