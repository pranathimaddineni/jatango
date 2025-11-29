import React, { FC } from 'react';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import ProgressSpinner from '../../components/ProgressSpinner';
import { Heading } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';

const theme = createTheme({});

interface PaymentProcessingProps {
  isSplitScreen?: boolean;
};

const PaymentProcessing: FC<PaymentProcessingProps> = ({isSplitScreen}) => {
  return (
    <ThemeProvider theme={theme}>
      <Stack height={isSplitScreen ? "50vh" : "100vh"} gap={isSplitScreen ? "24px" : "48px"} justifyContent="center" alignItems="center">
        <Stack gap="4px">
          <Heading color={colorTokens.textPrimary} size="md" textAlign="center">
            Processing
          </Heading>
          <Heading color={colorTokens.textPrimary} size="md" textAlign="center">
            Payment
          </Heading>
        </Stack>
        <ProgressSpinner size="48px" />
      </Stack>
    </ThemeProvider>
  );
};

export default PaymentProcessing;
