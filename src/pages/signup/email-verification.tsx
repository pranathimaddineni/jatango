import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import React, { useEffect, useState } from 'react';
import { Heading, Paragraph } from '../../theme/text-variants';
import { colorTokens } from '../../theme/color-tokens';
import LoginAndRegistrationLayout from '../../layouts/LoginAndRegistrationLayout';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import { useRequestEmailVerification } from '@/api';
import { useUser, withPageAuthRequired } from '@auth0/nextjs-auth0';
import OutlineButton from '../../componentsV2/buttons/OutlineButton';
import SnackbarComponent from '../../componentsV2/snackbars/Snackbar';
import { withTranslations } from '../../ssr';
import { useRouter } from 'next/router';
import ContainedButton from '../../componentsV2/buttons/ContainedButton';
import TaskAltRoundedIcon from '@mui/icons-material/TaskAltRounded';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';

const theme = createTheme({});

const EmailVerification = () => {
  const [verificationLinkSent, setVerificationLinkSentStatus] = useState(false);
  const [email, setEmail] = useState<string | null>(null);
  const [verificationError, setVerificationError] = useState(false);

  const [requestEmailVerification, { error: emailVerificationError, loading: emailVerifcationLoading }] =
    useRequestEmailVerification();

  const { user, error, isLoading } = useUser();
  const { push, query } = useRouter();

  const handleSendVerificationLink = async (email: string, resend?: boolean) => {
    try {
      const response = await requestEmailVerification({
        email: email
      });
      if (
        !emailVerificationError &&
        !emailVerifcationLoading &&
        response.emailVerificationResponse?.success &&
        resend
      ) {
        setVerificationLinkSentStatus(true);
      } else {
        if (emailVerificationError) {
          setVerificationError(emailVerificationError ? true : false);
        }
      }
    } catch (error) {
      setVerificationError(true);
    }
  };

  const formatEmail = (email: string) => {
    if (email?.length > 33) {
      const atIndex = email.indexOf('@');
      if (atIndex !== -1) {
        const beforeAt = email.slice(0, atIndex);
        const afterAt = email.slice(atIndex);
        return beforeAt + '\n' + afterAt;
      }
    }
    return email;
  };

  useEffect(() => {
    if (user?.email) {
      const { email } = user;
      setEmail(email);
    }
  }, [user]);

  useEffect(() => {
    if (email) {
      handleSendVerificationLink(email as string, false);
    }
  }, [email]);

  useEffect(() => {
    if (query.success === 'true' && email) {
      setTimeout(() => {
        push('/account');
      }, 1500);
    }
  }, [email, query.success]);

  return (
    <ThemeProvider theme={theme}>
      <LoginAndRegistrationLayout centerContent>
        <SnackbarComponent
          margin="36px 16px 0px 16px"
          open={verificationLinkSent || verificationError}
          autoHideDuration={6000}
          severity={verificationLinkSent ? 'success' : 'error'}
          onClose={() => {
            setVerificationLinkSentStatus(false);
          }}
          description={
            verificationLinkSent ? 'Verification code sent to your email' : 'Something went wrong. Please try again.'
          }
        />
        {query?.success === 'true' ? (
          <>
            <Box display="flex" justifyContent="center">
              <CheckIcon />
            </Box>
            <Stack p="0 16px" rowGap="24px">
              <Heading size="2xl" color={colorTokens.textSuccess} textAlign="center">
                Email Verified
              </Heading>
              {email ? (
                <Stack rowGap="24px">
                  <Paragraph size="lg" textAlign="center">
                    Your email has been verified. Hang tight while we direct you to the home screen.
                  </Paragraph>
                  <Paragraph size="lg" textAlign="center">
                    Refresh you screen if you are not redirected after 10 seconds.
                  </Paragraph>
                </Stack>
              ) : (
                <Stack rowGap="24px">
                  <Paragraph size="lg" textAlign="center">
                    Your email has been verified. You’re ready to log in!
                  </Paragraph>
                  <ContainedButton size="large" onClick={() => push('/login')}>
                    Log In
                  </ContainedButton>
                </Stack>
              )}
            </Stack>
            <Paragraph mt="16px" size="md" color={colorTokens.textPrimary} fontWeight="bold" textAlign="center">
              Need help?
            </Paragraph>
            <Paragraph size="md" textAlign="center">
              Call our help desk at +1 (440) 554-5304
            </Paragraph>
            <Box pt="100px"></Box>
          </>
        ) : query?.success === 'false' && query?.message?.includes('expired') ? (
          <>
            <Box display="flex" justifyContent="center">
              <AlertIcon />
            </Box>
            <Stack p="0 24px" rowGap="24px">
              <Heading size="2xl" color={colorTokens.textAlert} textAlign="center">
                Link Expired
              </Heading>
              <Paragraph size="lg" textAlign="center">
                Looks like this verification link has expired. Don’t worry, we can send you a new one.
              </Paragraph>
              <OutlineButton size="large" onClick={() => handleSendVerificationLink(email as string, true)}>
                Resend Verification Link
              </OutlineButton>
            </Stack>
          </>
        ) : (
          <>
            <Box display="flex" justifyContent="center">
              <MailIcon />
            </Box>
            <Stack p="0 24px" rowGap="24px">
              <Heading size="2xl" color={colorTokens.textAccent} textAlign="center">
                Verify your email
              </Heading>
              <Paragraph size="lg" textAlign="center">
                Please verify your email address by <br /> clicking the link we sent to <br />{' '}
                <strong>{formatEmail(email as string)}</strong>
              </Paragraph>
              <Paragraph size="lg" textAlign="center">
                If you don’t see the email, you may need to check your spam folder
              </Paragraph>
              <Paragraph size="lg" textAlign="center">
                Still can't find the email?
              </Paragraph>
              <OutlineButton size="large" onClick={() => handleSendVerificationLink(email as string, true)}>
                Resend Verification Link
              </OutlineButton>
            </Stack>
          </>
        )}
      </LoginAndRegistrationLayout>
    </ThemeProvider>
  );
};

export default EmailVerification;

const MailIcon = styled(MailOutlineRoundedIcon)(() => ({
  fill: colorTokens.iconPrimary,
  width: '96px',
  height: '96px'
}));

const CheckIcon = styled(TaskAltRoundedIcon)(() => ({
  fill: colorTokens.textSuccess,
  width: '96px',
  height: '96px'
}));

const AlertIcon = styled(WarningAmberRoundedIcon)(() => ({
  fill: colorTokens.iconAlert,
  width: '96px',
  height: '96px'
}));
