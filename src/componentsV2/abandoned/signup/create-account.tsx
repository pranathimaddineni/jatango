import React, { useState } from 'react';
import {
  Box,
  createTheme,
  ThemeProvider,
  Stack,
} from '@mui/material';
import { Heading, Paragraph } from '../../../theme/text-variants';
import { colorTokens } from '../../../theme/color-tokens';
import LoginAndRegistrationLayout from '../../../layouts/LoginAndRegistrationLayout';
import RegistrationForm from '../../forms/RegistrationForm';
import SnackbarComponent from '@/componentsV2/snackbars/Snackbar';

const theme = createTheme({});

const CreateAccount = () => {
  const [error, setError] = useState('');
  return (
    <ThemeProvider theme={theme}>
      <LoginAndRegistrationLayout backUrl="/signup" centerContent>
        <Stack alignItems="flex-start" position="relative">
        <SnackbarComponent
            margin="36px 16px 0px 16px"
            open={error.length > 1}
            autoHideDuration={6000}
            severity={'error'}
            onClose={() => {
              setError('')
            }}
            description={error}
          />
          <Heading size="xl" color={colorTokens.textPrimary} mt="16px">
            Create Your Account
          </Heading>
          <Paragraph size="md">Set your password and email for your Jatango account</Paragraph>
        </Stack>
        <RegistrationForm setError={setError}/>
        <Box mb="24px"></Box>
      </LoginAndRegistrationLayout>
    </ThemeProvider>
  );
};

export default CreateAccount;