import { Box, createTheme, Stack, ThemeProvider } from '@mui/material';
import { Heading, Paragraph } from '@/theme/text-variants';
import { colorTokens } from '@/theme/color-tokens';
import LoginAndRegistrationLayout from '@/layouts/LoginAndRegistrationLayout';
import React, { useState } from 'react';
import SnackbarComponent from '@/componentsV2/snackbars/Snackbar';
// import LoginForm from '@/componentsV2/forms/LoginForm';
import { GetServerSidePropsContext } from 'next';
import { authRedirect } from '../../../lib';

const theme = createTheme({});

const EnterDetails = () => {
  const [error, setError] = useState('');
  return (
    <ThemeProvider theme={theme}>
      <LoginAndRegistrationLayout backUrl="/login" alignItems='center'>
        <Stack alignItems="flex-start" position="relative">
          <SnackbarComponent
            margin="36px 16px 0px 16px"
            open={error.length > 1}
            autoHideDuration={6000}
            severity={'error'}
            onClose={() => {
              setError('');
            }}
            description={error}
          />
          <Heading size="xl" color={colorTokens.textPrimary} mt="16px">
            Welcome!
          </Heading>
          <Paragraph size="md">Enter your email and password to log in.</Paragraph>
        </Stack>
        {/* <LoginForm setError={setError} /> */}
        <Box mb="24px"></Box>
      </LoginAndRegistrationLayout>
    </ThemeProvider>
  );
};

export default EnterDetails;

export const getServerSideProps = async (ctx: GetServerSidePropsContext) => await authRedirect(ctx);
