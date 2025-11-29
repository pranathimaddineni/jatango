import { Box, ThemeProvider, createTheme } from '@mui/material';
import React, { FC, useMemo } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import PersonalInfoForm from './Forms/PersonalInfoForm';
import { useUser } from '@auth0/nextjs-auth0';

interface PersonalInfoDetailsProps { }

const PersonalInfoDetails: FC<PersonalInfoDetailsProps> = ({ }) => {
  const theme = useMemo(() => createTheme(), []);

  return (
    <ThemeProvider theme={theme}>
      <Box marginTop={'16px'}>
        <Heading size="xl" color={colorTokens.textPrimary}>
          Tax Information
        </Heading>
        <Paragraph size="md" paddingTop={'8px'} color={colorTokens.textSubtle}>
          Please provide the following identification information. We need this for tax purposes, so that Jatango can pay you. This info will never be shared publicly.
        </Paragraph>
        <PersonalInfoForm />
      </Box>
    </ThemeProvider>
  );
};
export default PersonalInfoDetails;
