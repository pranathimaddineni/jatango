import { Box, ThemeProvider, createTheme } from '@mui/material';
import React, { FC, useMemo } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import ProgressSpinner from '../ProgressSpinner';
import { colors } from '../../theme/colors';

interface SitTightProps {}

const SitTight: FC<SitTightProps> = ({}) => {
  const theme = useMemo(() => createTheme(), []);
  return (
    <ThemeProvider theme={theme}>
      <Box display="flex" flexDirection="column" paddingTop={'211px'} alignItems={'center'} paddingBottom={'211px'}>
        <Heading size="xl" color={colorTokens.textPrimary} paddingBottom={'24px'}>
          Sit Tight
        </Heading>
        <ProgressSpinner size="3rem" />
        <Paragraph size="md" paddingTop={'24px'} color={colors.gray700} textAlign={'center'}>
          While we make sure everything
        </Paragraph>
        <Paragraph size="md" color={colors.gray700} textAlign={'center'}>
          is in order...
        </Paragraph>
      </Box>
    </ThemeProvider>
  );
};
export default SitTight;
