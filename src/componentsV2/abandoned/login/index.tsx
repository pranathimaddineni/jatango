import React from 'react';
import { Box, Stack, styled, createTheme, ThemeProvider, Grid } from '@mui/material';
import { Heading, Paragraph, Overline } from '@/theme/text-variants';
import ContainedButton from '../../buttons/ContainedButton';
import Logo from '@/img/logo.svg';
import FacebookRoundedIcon from '@mui/icons-material/FacebookRounded';
import GoogleIcon from '@/img/google-icon.svg';
import AppleIcon from '@mui/icons-material/Apple';
import { useRouter } from 'next/router';
import { colorTokens } from '@/theme/color-tokens';
import LoginAndRegistrationLayout from '../../../layouts/LoginAndRegistrationLayout';
import TextButton from '../../buttons/TextButton';
import FacebookButton from '../../buttons/SocialLoginButtons/FacebookButton';
import AppleButton from '../../buttons/SocialLoginButtons/AppleButton';
import GoogleButton from '../../buttons/SocialLoginButtons/GoogleButton';
import { handleAuthWithGoogle, handleAuthWithFacebook, handleAuthWithApple } from '../../../lib/utils/authentication';
import HeroImage from '@/img/pexels-anna-nekrashevich-12433027.jpg';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';

const theme = createTheme({});

const Login = () => {
  const { push, query } = useRouter();
  const buildLoginUrl = (basePath: string) => {
    if (query.returnTo) {
      const encodedReturnTo = encodeURIComponent(query.returnTo as string);
      return `${basePath}?returnTo=${encodedReturnTo}`;
    }
    return basePath;
  };
  return (
    <ThemeProvider theme={theme}>
      <MainWrapper>
        <HeroImageContainer></HeroImageContainer>
        <Box p="16px 0">
          <LoginAndRegistrationLayout centerContent hideFooter>
            <Stack textAlign="center" alignItems="center" justifyContent="center" rowGap="16px">
              <Heading size="lg">Log In</Heading>
              <Logo height="55px" />
              <Box maxWidth="280px">
                <Paragraph size="sm" color={colorTokens.textSubtle}>
                  Select how you'd like to log in to continue
                </Paragraph>
              </Box>
            </Stack>
            <Stack marginTop="24px" rowGap="16px" textAlign="center">
              <FacebookButton
                fullWidth
                size="large"
                onClick={() =>
                  handleAuthWithFacebook(buildLoginUrl(`${window.location.href.split('/login')[0]}/account`))
                }
              >
                <Stack direction="row" columnGap="8px">
                  <FacebookRoundedIcon />
                  Continue with Facebook
                </Stack>
              </FacebookButton>
              <GoogleButton
                fullWidth
                size="large"
                onClick={() =>
                  handleAuthWithGoogle(buildLoginUrl(`${window.location.href.split('/login')[0]}/account`))
                }
              >
                <Stack direction="row" columnGap="8px">
                  <GoogleIcon />
                  Continue with Gmail
                </Stack>
              </GoogleButton>
              <AppleButton
                fullWidth
                size="large"
                onClick={() => handleAuthWithApple(buildLoginUrl(`${window.location.href.split('/login')[0]}/account`))}
              >
                <Stack direction="row" columnGap="8px">
                  <AppleIcon />
                  Continue with Apple
                </Stack>
              </AppleButton>
              <Overline size="sm" fontWeight="semibold" color={colorTokens.textSubtle}>
                OR
              </Overline>
              <ContainedButton
                fullWidth
                size="large"
                onClick={() => {
                  push(buildLoginUrl('/login/enter-details'));
                }}
              >
                <Stack direction="row" columnGap="8px">
                  <EmailOutlinedIcon />
                  Continue with Email
                </Stack>
              </ContainedButton>
            </Stack>
            <Stack marginTop="24px" direction="row" alignItems="center" justifyContent="center" columnGap="4px">
              <Paragraph size="sm" color={colorTokens.textSubtle}>
                Don't have an account yet?
              </Paragraph>
              <TextButton size="small" onClick={() => push('/signup')}>
                Sign Up
              </TextButton>
            </Stack>
            <Box margin="24px 0" textAlign="center" display="flex" justifyContent="center">
              <Paragraph size="xs" color={colorTokens.textSubtle}>
                By continuing, you agree to our Terms of Use and acknowledge that you have read our Privacy Policy to
                learn how we collect, use, and share your data.
              </Paragraph>
            </Box>
          </LoginAndRegistrationLayout>
        </Box>
      </MainWrapper>
    </ThemeProvider>
  );
};

export default Login;

const MainWrapper = styled(Box)`
  display: grid;
  width: 100%;
  grid-template-columns: 5fr 3fr;
  @media (max-width: 1030px) {
    display: block;
  } ;
`;

const HeroImageContainer = styled(Box)`
  background-image: url('${HeroImage.src}');
  background-size: cover;
  background-position: center;
  height: 100%;
  @media (max-width: 1030px) {
    display: none;
  } ;
`;
