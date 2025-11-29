import { Box, ThemeProvider, createTheme } from '@mui/material';
import React, { FC, useMemo } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import ContactSetup from './Forms/ContactSetup';

interface ShopContactInfoProps {}

const ShopContactInfo: FC<ShopContactInfoProps> = ({}) => {
  const theme = useMemo(() => createTheme(), []);
  return (
    <ThemeProvider theme={theme}>
      <Box paddingLeft={'24px'} paddingRight={'24px'} marginTop={'16px'}>
        <Heading size="xl" color={colorTokens.textPrimary}>
          Contact Info
        </Heading>
        <Paragraph size="md" paddingTop={'8px'} color={colorTokens.textSubtle}>
          How should customers get ahold of you?
        </Paragraph>
        <ContactSetup />
      </Box>
    </ThemeProvider>
  );
};
export default ShopContactInfo;
