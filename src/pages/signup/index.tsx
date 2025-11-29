import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import React from 'react';
import { Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import { GetServerSideProps } from 'next';

const theme = createTheme({});

const Signup = () => {
  return (
    <ThemeProvider theme={theme}>
      <Stack height="100vh" width="100%" alignItems="center" justifyContent="center">
        <Paragraph size="xl" color={colorTokens.textPrimary}>Please hold on while we redirect you to signup...</Paragraph>
      </Stack>
    </ThemeProvider>
  );
};

export const getServerSideProps: GetServerSideProps = async () => ({
    redirect: {
      destination: '/api/auth/signup',
      permanent: false
    }
  });

export default Signup;
