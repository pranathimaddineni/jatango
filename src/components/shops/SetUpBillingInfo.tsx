import { Box, ThemeProvider, createTheme } from '@mui/material';
import React, { FC, useMemo } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import BillingSetup from './Forms/BillingSetup';

interface SetUpBillingInfoProps {}

const SetUpBillingInfo: FC<SetUpBillingInfoProps> = ({}) => {
  const theme = useMemo(() => createTheme(), []);
  return (
    <ThemeProvider theme={theme}>
      <Box paddingLeft={'24px'} paddingRight={'24px'} marginTop={'16px'}>
        <Heading size="xl" color={colorTokens.textPrimary}>
          Set up Billing
        </Heading>
        <Paragraph size="md" paddingTop={'8px'} color={colorTokens.textSubtle}>
          What credit card will you like to use to pay for shipping expenses?
        </Paragraph>
        <BillingSetup />
      </Box>
    </ThemeProvider>
  );
};
export default SetUpBillingInfo;
