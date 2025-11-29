import { Box, ThemeProvider, createTheme } from '@mui/material';
import React, { FC, useMemo } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import BusinessInfoForm from './Forms/BusinessInfoForm';

interface BusinessInfoDetailsProps {}

const BusinessInfoDetails: FC<BusinessInfoDetailsProps> = ({}) => {
  const theme = useMemo(() => createTheme(), []);
  return (
    <ThemeProvider theme={theme}>
      <Box marginTop={'16px'}>
        <Heading size="xl" color={colorTokens.textPrimary}>
          Business Info
        </Heading>
        <Paragraph size="md" paddingTop={'8px'} color={colorTokens.textSubtle}>
          Please provide the following identification information. We need this for tax purposes, and will never share
          this publicly on Jatango.
        </Paragraph>
        <BusinessInfoForm />
      </Box>
    </ThemeProvider>
  );
};
export default BusinessInfoDetails;
